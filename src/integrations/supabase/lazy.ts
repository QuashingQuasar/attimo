// Loads the Supabase client on first use. supabase-js is ~200 KB of JS
// (~52 KB gzipped) and the site only needs it when a visitor submits a form
// (waitlist, newsletter, first-order popup, unsupported-country notice), so
// those handlers fetch it on submit instead of every page shipping it upfront.
export const getSupabase = () => import("./client").then((m) => m.supabase);
