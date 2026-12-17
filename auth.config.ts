import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  pages: {
    signIn: '/login',
  },

  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith('/dashboard');
      const isOnLogin = nextUrl.pathname.startsWith('/login');

      // Dashboard requires login
      if (isOnDashboard) {
        return isLoggedIn;
      }

      // If already logged in and visiting login,
      // send them to dashboard.
      if (isOnLogin && isLoggedIn) {
        return Response.redirect(new URL('/dashboard', nextUrl));
      }

      // Allow all other pages, including the home page.
      return true;
    },
  },

  providers: [],
} satisfies NextAuthConfig;