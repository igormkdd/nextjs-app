/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@/app/lib/auth';

export const GET = withAuth(async (req: NextRequest, user: any) => {
    console.log("Admin GET request received");

    return new NextResponse(JSON.stringify({ message: 'Admin Area' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
    });
});

