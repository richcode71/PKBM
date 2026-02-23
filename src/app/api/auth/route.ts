import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const { username, password } = await request.json();

        const validUsername = process.env.NEXT_PUBLIC_ADMIN_USER;
        const validPassword = process.env.ADMIN_PASSWORD;

        if (username === validUsername && password === validPassword) {
            // Set a secure HTTP-only cookie
            const response = NextResponse.json({ success: true });
            response.cookies.set({
                name: "auth_token",
                value: "authenticated",
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
                path: "/",
                maxAge: 60 * 60 * 24 * 7, // 1 week
            });
            return response;
        }

        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    } catch (_error) {
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}
