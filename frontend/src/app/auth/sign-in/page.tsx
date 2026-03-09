import Link from "next/link";

function GoogleIcon() {
    return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
            <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
            />
            <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
            />
            <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
            />
            <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
            />
        </svg>
    );
}

function AppleIcon() {
    return (
        <svg
            className="w-5 h-5 fill-slate-900 dark:fill-white"
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.702z" />
        </svg>
    );
}

export default function SignInPage() {
    return (
        <main className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 flex flex-col items-center justify-center p-4 relative overflow-hidden">
            <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="fixed bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="w-full max-w-[440px] z-10">
                <div className="flex items-center justify-center gap-2 mb-8 cursor-pointer">
                    <div className="bg-primary p-2 rounded-xl text-white shadow-lg shadow-primary/20">
                        <svg
                            className="w-6 h-6"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                        >
                            <path d="M4 5a3 3 0 0 1 3-3h2v2H7a1 1 0 0 0-1 1v3h3v2H6v4h3v2H6v3a1 1 0 0 0 1 1h2v2H7a3 3 0 0 1-3-3V5Zm16 0v14a3 3 0 0 1-3 3h-2v-2h2a1 1 0 0 0 1-1v-3h-3v-2h3v-4h-3V8h3V5a1 1 0 0 0-1-1h-2V2h2a3 3 0 0 1 3 3ZM9 11h6v2H9v-2Z" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                        Skill<span className="text-primary">Exchange</span>
                    </h1>
                </div>

                <div className="bg-white dark:bg-card-dark rounded-3xl p-8 md:p-10 border border-slate-200 dark:border-slate-800 shadow-2xl [box-shadow:0_0_0_1px_rgba(43,108,238,0.1),0_4px_24px_-1px_rgba(0,0,0,0.2)]">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                            Welcome Back
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">
                            Enter your credentials to access your account
                        </p>
                    </div>

                    <form className="space-y-6">
                        <div className="space-y-2">
                            <label
                                className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1"
                                htmlFor="email"
                            >
                                Email Address
                            </label>

                            <div className="relative rounded-xl transition-all duration-200 focus-within:ring-2 focus-within:ring-primary/30">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M3 5h18a1 1 0 0 1 1 1v.217l-10 6.25-10-6.25V6a1 1 0 0 1 1-1Zm19 3.383-7.485 4.678a5 5 0 0 1-5.03 0L2 8.383V18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1V8.383Z" />
                                    </svg>
                                </div>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="name@company.com"
                                    className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700/50 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-primary/50 transition-all"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-1">
                                <label
                                    className="text-sm font-semibold text-slate-700 dark:text-slate-300"
                                    htmlFor="password"
                                >
                                    Password
                                </label>
                                <Link
                                    href="#"
                                    className="text-xs font-bold text-primary hover:text-primary/80 transition-colors"
                                >
                                    Forgot password?
                                </Link>
                            </div>

                            <div className="relative rounded-xl transition-all duration-200 focus-within:ring-2 focus-within:ring-primary/30">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M17 8h-1V6a4 4 0 1 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-7-2a2 2 0 1 1 4 0v2h-4V6Zm2 9a1.5 1.5 0 0 1-.75-2.8V11h1.5v1.2A1.5 1.5 0 0 1 12 15Z" />
                                    </svg>
                                </div>

                                <input
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-12 py-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700/50 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-primary/50 transition-all"
                                />

                                <button
                                    type="button"
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                                >
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 5c5.23 0 9.27 3.36 10.74 6.14a1.85 1.85 0 0 1 0 1.72C21.27 15.64 17.23 19 12 19S2.73 15.64 1.26 12.86a1.85 1.85 0 0 1 0-1.72C2.73 8.36 6.77 5 12 5Zm0 2C7.73 7 4.39 9.7 3.05 12 4.39 14.3 7.73 17 12 17s7.61-2.7 8.95-5C19.61 9.7 16.27 7 12 7Zm0 1.5A3.5 3.5 0 1 1 8.5 12 3.5 3.5 0 0 1 12 8.5Zm0 2A1.5 1.5 0 1 0 13.5 12 1.5 1.5 0 0 0 12 10.5Z" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/25 transition-all active:scale-[0.98]"
                        >
                            Sign In
                        </button>

                        <div className="relative py-4">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-200 dark:border-slate-800" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-white dark:bg-card-dark px-4 text-slate-500 font-medium">
                                    Or continue with
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4">
                            <button
                                type="button"
                                className="flex items-center justify-center gap-2 py-3 border border-slate-200 dark:border-slate-700/50 rounded-xl bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            >
                                <GoogleIcon />
                                <span className="text-sm font-semibold">Continue with Google</span>
                            </button>
                        </div>
                    </form>
                </div>

                <p className="text-center mt-8 text-slate-500 dark:text-slate-400 text-sm font-medium">
                    Don&apos;t have an account?
                    <Link
                        href="/auth/sign-up"
                        className="text-primary font-bold hover:underline underline-offset-4 ml-1"
                    >
                        Sign Up
                    </Link>
                </p>
            </div>
        </main>
    );
}