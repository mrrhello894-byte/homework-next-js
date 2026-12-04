
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {

    console.log("===== Proxy will reander here =====")

    const refreshToken = request.cookies.get('refresh_token'); //value of 

    console.log(`RefreshToken in proxy : ${refreshToken}`)

    if(!refreshToken?.value && request.nextUrl.href.match('/dashboard')){
        return NextResponse.redirect(new URL('/login', request.url))
    }
    return NextResponse.next();

}

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  matcher: ['/about/:path*','/dashboard/:path*']
}