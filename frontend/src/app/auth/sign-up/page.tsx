import Link from "next/link";

function GoogleIcon() {
    return (
        <svg className="size-5" viewBox="0 0 24 24" aria-hidden="true">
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
            className="size-5 fill-slate-900 dark:fill-white"
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.03 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.702z" />
        </svg>
    );
}

function BrandLogo() {
    return (
        <div className="flex flex-col items-center mb-8">
            <div className="flex items-center gap-2 text-primary mb-2">
                <div className="size-8">
                    <svg fill="currentColor" viewBox="0 0 48 48" aria-hidden="true">
                        <path d="M39.5563 34.1455V13.8546C39.5563 15.708 36.8773 17.3437 32.7927 18.3189C30.2914 18.916 27.263 19.2655 24 19.2655C20.737 19.2655 17.7086 18.916 15.2073 18.3189C11.1227 17.3437 8.44365 15.708 8.44365 13.8546V34.1455C8.44365 35.9988 11.1227 37.6346 15.2073 38.6098C17.7086 39.2069 20.737 39.5564 24 39.5564C27.263 39.5564 30.2914 39.2069 32.7927 38.6098C36.8773 37.6346 39.5563 35.9988 39.5563 34.1455Z" />
                        <path
                            clipRule="evenodd"
                            d="M10.4485 13.8519C10.4749 13.9271 10.6203 14.246 11.379 14.7361C12.298 15.3298 13.7492 15.9145 15.6717 16.3735C18.0007 16.9296 20.8712 17.2655 24 17.2655C27.1288 17.2655 29.9993 16.9296 32.3283 16.3735C34.2508 15.9145 35.702 15.3298 36.621 14.7361C37.3796 14.246 37.5251 13.9271 37.5515 13.8519C37.5287 13.7876 37.4333 13.5973 37.0635 13.2931C36.5266 12.8516 35.6288 12.3647 34.343 11.9175C31.79 11.0295 28.1333 10.4437 24 10.4437C19.8667 10.4437 16.2099 11.0295 13.657 11.9175C12.3712 12.3647 11.4734 12.8516 10.9365 13.2931C10.5667 13.5973 10.4713 13.7876 10.4485 13.8519ZM37.5563 18.7877C36.3176 19.3925 34.8502 19.8839 33.2571 20.2642C30.5836 20.9025 27.3973 21.2655 24 21.2655C20.6027 21.2655 17.4164 20.9025 14.7429 20.2642C13.1498 19.8839 11.6824 19.3925 10.4436 18.7877V34.1275C10.4515 34.1545 10.5427 34.4867 11.379 35.027C12.298 35.6207 13.7492 36.2054 15.6717 36.6644C18.0007 37.2205 20.8712 37.5564 24 37.5564C27.1288 37.5564 29.9993 37.2205 32.3283 36.6644C34.2508 36.2054 35.702 35.6207 36.621 35.027C37.4573 34.4867 37.5485 34.1546 37.5563 34.1275V18.7877ZM41.5563 13.8546V34.1455C41.5563 36.1078 40.158 37.5042 38.7915 38.3869C37.3498 39.3182 35.4192 40.0389 33.2571 40.5551C30.5836 41.1934 27.3973 41.5564 24 41.5564C20.6027 41.5564 17.4164 41.1934 14.7429 40.5551C12.5808 40.0389 10.6502 39.3182 9.20848 38.3869C7.84205 37.5042 6.44365 36.1078 6.44365 34.1455L6.44365 13.8546C6.44365 12.2684 7.37223 11.0454 8.39581 10.2036C9.43325 9.3505 10.8137 8.67141 12.343 8.13948C15.4203 7.06909 19.5418 6.44366 24 6.44366C28.4582 6.44366 32.5797 7.06909 35.657 8.13948C37.1863 8.67141 38.5667 9.3505 39.6042 10.2036C40.6278 11.0454 41.5563 12.2684 41.5563 13.8546Z"
                            fillRule="evenodd"
                        />
                    </svg>
                </div>
                <span className="text-2xl font-extrabold tracking-tight">
                    SkillExchange
                </span>
            </div>
        </div>
    );
}

export default function SignUpPage() {
    return (
        <main className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 flex items-center justify-center p-6">
            <div className="w-full max-w-[480px]">
                <BrandLogo />

                <div className="relative bg-background-light dark:bg-card-dark rounded-3xl p-8 shadow-2xl border border-primary/5 before:content-[''] before:absolute before:inset-[-1px] before:bg-[linear-gradient(to_bottom_right,rgba(43,108,238,0.3),transparent,rgba(43,108,238,0.1))] before:rounded-[1.5rem] before:-z-10">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
                            Create an Account
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 font-medium">
                            Start your journey of learning and teaching today
                        </p>
                    </div>

                    <form className="space-y-5">
                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">
                                Full Name
                            </label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-4.418 0-8 2.015-8 4.5V21h16v-2.5C20 16.015 16.418 14 12 14Z" />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50 dark:bg-background-dark/50 border border-slate-200 dark:border-slate-700/50 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">
                                Email Address
                            </label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M3 5h18a1 1 0 0 1 1 1v.217l-10 6.25-10-6.25V6a1 1 0 0 1 1-1Zm19 3.383-7.485 4.678a5 5 0 0 1-5.03 0L2 8.383V18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1V8.383Z" />
                                    </svg>
                                </div>
                                <input
                                    type="email"
                                    placeholder="name@company.com"
                                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50 dark:bg-background-dark/50 border border-slate-200 dark:border-slate-700/50 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">
                                Password
                            </label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M17 8h-1V6a4 4 0 1 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-7-2a2 2 0 1 1 4 0v2h-4V6Zm2 9a1.5 1.5 0 0 1-.75-2.8V11h1.5v1.2A1.5 1.5 0 0 1 12 15Z" />
                                    </svg>
                                </div>
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50 dark:bg-background-dark/50 border border-slate-200 dark:border-slate-700/50 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600"
                                />
                            </div>

                            <div className="flex gap-1 mt-2 px-1">
                                <div className="h-1 flex-1 bg-primary rounded-full" />
                                <div className="h-1 flex-1 bg-primary rounded-full" />
                                <div className="h-1 flex-1 bg-slate-200 dark:bg-slate-700 rounded-full" />
                                <div className="h-1 flex-1 bg-slate-200 dark:bg-slate-700 rounded-full" />
                                <span className="text-[10px] uppercase font-bold text-primary ml-2">
                                    Medium
                                </span>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 py-1">
                            <div className="flex items-center h-5">
                                <input
                                    id="terms"
                                    type="checkbox"
                                    className="w-5 h-5 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary/20 bg-slate-50 dark:bg-background-dark"
                                />
                            </div>
                            <label
                                htmlFor="terms"
                                className="text-sm text-slate-500 dark:text-slate-400 leading-tight"
                            >
                                I agree to the{" "}
                                <Link href="#" className="text-primary hover:underline font-medium">
                                    Terms
                                </Link>{" "}
                                and{" "}
                                <Link href="#" className="text-primary hover:underline font-medium">
                                    Privacy Policy
                                </Link>
                            </label>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] mt-2"
                        >
                            Create Account
                        </button>

                        <div className="relative py-4">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-200 dark:border-slate-700/50" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-background-light dark:bg-card-dark px-4 text-slate-400 font-bold tracking-widest">
                                    Or sign up with
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4">
                            <button
                                type="button"
                                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                            >
                                <GoogleIcon />
                                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
                                    Continue with Google
                                </span>
                            </button>
                        </div>
                    </form>

                    <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700/50 text-center">
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Already have an account?
                            <Link
                                href="/auth/sign-in"
                                className="text-primary hover:text-primary/80 font-bold ml-1 transition-colors"
                            >
                                Log In
                            </Link>
                        </p>
                    </div>
                </div>

                <div className="flex justify-center gap-6 mt-8">
                    <Link
                        href="#"
                        className="text-xs font-semibold text-slate-400 hover:text-primary transition-colors uppercase tracking-wider"
                    >
                        Support
                    </Link>
                    <Link
                        href="#"
                        className="text-xs font-semibold text-slate-400 hover:text-primary transition-colors uppercase tracking-wider"
                    >
                        Help Center
                    </Link>
                    <Link
                        href="#"
                        className="text-xs font-semibold text-slate-400 hover:text-primary transition-colors uppercase tracking-wider"
                    >
                        Privacy
                    </Link>
                </div>
            </div>
        </main>
    );
}