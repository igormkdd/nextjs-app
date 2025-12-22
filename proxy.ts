import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { JwtPayload } from 'jsonwebtoken';
import { verifyToken } from './app/lib/auth';

// Define which routes are protected
const protectedRoutes = [
    '/api/admin',
    '/api/settings'
];

// Define which permissions each protected route requires
const routePermissions: Record<string, string[]> = {
    '/api/admin': ['CREATE_USER', 'VIEW_LOGS', 'READ_SENSORS', 'WRITE_SENSORS'],
    '/api/settings': ['EDIT_SETTINGS']
};

const CORS_HEADERS = {
    'Access-Control-Allow-Origin': 'http://localhost:5173',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export const config = {
    matcher: '/api/:path*',
};

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Handle CORS preflight requests
    if (request.method === 'OPTIONS') {
        return new Response(null, {
            status: 204,
            headers: CORS_HEADERS,
        });
    }

    // Skip authorization if route is public
    const isProtected = protectedRoutes.some((route) => pathname.startsWith(route));
    console.log(`Request to: ${pathname} is protected: ${isProtected}`);

    if (!isProtected) {
        console.log('Public route accessed, skipping authorization');
        const res = NextResponse.next();
        Object.entries(CORS_HEADERS).forEach(([key, value]) => res.headers.set(key, value));
        return res;
    }

    console.log('Protected route accessed, performing authorization');
    // --- Authorization header validation ---
    const authHeader = request.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
        return new NextResponse(JSON.stringify({ error: 'Unauthorized: Missing or invalid Authorization header' }), {
            status: 401,
            headers: CORS_HEADERS,
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = verifyToken(token) as JwtPayload & {
            userId: string;
            roles?: string[];
            permissions?: string[];
        };

        console.log('Decoded JWT payload:', decoded);

        // Permission check for route (supports prefix matching, e.g., '/api/admin' matches '/api/admin/*')
        const matchedRoute = Object.keys(routePermissions).find((route) => pathname.startsWith(route));
        console.log('Matched route for permissions:', matchedRoute);
        const requiredPermissions = matchedRoute ? routePermissions[matchedRoute] : undefined;

        console.log('Required permissions for this route:', requiredPermissions);

        if (requiredPermissions && requiredPermissions.length > 0) {
            const userPermissions = decoded.permissions || [];
            const hasAllPermissions = requiredPermissions.every((permission) => userPermissions.includes(permission));

            if (!hasAllPermissions) {
                return new NextResponse(JSON.stringify({ error: 'Forbidden: Insufficient permissions' }), {
                    status: 403,
                    headers: CORS_HEADERS,
                });
            }
        }

        // Pass user context down the line
        const requestHeaders = new Headers(request.headers);
        requestHeaders.set('x-user', JSON.stringify(decoded));

        const response = NextResponse.next({
            request: { headers: requestHeaders },
        });

        Object.entries(CORS_HEADERS).forEach(([key, value]) => response.headers.set(key, value));
        return response;
    } catch (err: any) {
        console.error('JWT verification failed:', err?.message);

        return new NextResponse(JSON.stringify({ error: 'Unauthorized: Invalid or expired token' }), {
            status: 401,
            headers: CORS_HEADERS,
        });
    }
}
