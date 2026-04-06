// const API_URL = "http://localhost:3000"; // NextJS backend URL

export type AuthUser = {
    id: string;
    username: string;
    roles: string[];
    permissions: string[];
    [key: string]: unknown;
};

export type AuthResponse = {
    message?: string;
    token?: string;
    user?: AuthUser;
    error?: string;
};

export async function register(name: string, username: string, email: string, password: string) {
    const res = await fetch(`/api/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, username, email, password }),
    });
    return res.json();
}

export async function login(username: string, password: string) {
    const res = await fetch(`/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
    });
    return res.json();
}

// Authentication helpers

function parseJwt(token: string): Record<string, unknown> | null {
    try {
        const payload = token.split('.')[1];
        // Base64 decode (browser)
        const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
        const json = decodeURIComponent(atob(base64).split('').map(function (c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        return JSON.parse(json) as Record<string, unknown>;
    } catch {
        return null;
    }
}

function isTokenValid(token: string): boolean {
    const payload = parseJwt(token);

    if (!payload) {
        return true;
    }

    // if not parsable, be permissive here
    const now = Math.floor(Date.now() / 1000);
    const expRaw = payload.exp as unknown;

    let expNum: number | undefined;
    if (typeof expRaw === 'number') {
        expNum = expRaw;
    } else if (typeof expRaw === 'string') {
        const parsed = parseInt(expRaw, 10);

        if (!Number.isNaN(parsed)) {
            expNum = parsed;
        }
    }
    if (!expNum) {
        return true
    };

    // no valid exp in token -> consider valid
    return expNum > now;
}

export function saveAuth(resp: AuthResponse) {
    if (resp.token) {
        localStorage.setItem('token', resp.token);
    }
    if (resp.user) {
        localStorage.setItem('user', JSON.stringify(resp.user));
    }
}

export function clearAuth() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
}

export function getToken(): string | null {
    return localStorage.getItem('token');
}

export function getUser(): AuthUser | null {
    const stored = localStorage.getItem('user');
    if (stored) {
        try {
            return JSON.parse(stored) as AuthUser;
        } catch {
            return null;
        }
    }

    const token = getToken();
    if (token) {
        const payload = parseJwt(token);
        if (payload) {
            // Some backends embed user info in the token
            if (payload.user && typeof payload.user === 'object') return payload.user as AuthUser;
            // Try to construct a best-effort user
            const user: Partial<AuthUser> = {};
            if (typeof payload.username === 'string') {
                user.username = payload.username
            }

            if (typeof payload.userId === 'string') {
                user.id = payload.userId
            } else if (typeof payload.sub === 'string') {
                user.id = payload.sub
            }

            if (Array.isArray(payload.roles)) {
                user.roles = (payload.roles as unknown[]).filter(r => typeof r === 'string').map(String);
            }

            if (Array.isArray(payload.permissions)) {
                user.permissions = (payload.permissions as unknown[]).filter(p => typeof p === 'string').map(String);
            }

            if (Object.keys(user).length > 0) {
                return user as AuthUser;
            }
        }
    }

    return null;
}

export function isAuthenticated(): boolean {
    const token = getToken();
    if (!token) {
        return false;
    }

    if (!isTokenValid(token)) {
        clearAuth();
        return false;
    }

    return true;
}

export function hasRole(role: string): boolean {
    const user = getUser();
    return !!(user && user.roles && user.roles.includes(role));
}

export function hasPermission(permission: string): boolean {
    const user = getUser();
    return !!(user && user.permissions && user.permissions.includes(permission));
}

/**
 * WiP: Check authorization
 * - roles: at least one role must match
 * - permissions: all permissions must be present
 */
export function authorize(opts: { roles?: string[]; permissions?: string[] } = {}): boolean {
    const { roles, permissions } = opts;
    const user = getUser();

    if (!user) {
        return false;
    }

    if (roles && roles.length > 0) {
        const hasAnyRole = roles.some(r => user.roles?.includes(r));
        if (!hasAnyRole) return false;
    }

    if (permissions && permissions.length > 0) {
        const hasAllPerms = permissions.every(p => user.permissions?.includes(p));

        if (!hasAllPerms) {
            return false;
        }
    }

    return true;
}
