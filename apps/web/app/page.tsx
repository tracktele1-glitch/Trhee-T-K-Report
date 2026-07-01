import Link from 'next/link';

export default function Home() {
    return (
        <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-8">
            <div className="max-w-3xl w-full rounded-3xl bg-slate-900/90 border border-slate-800 p-10 shadow-2xl">
                <div className="space-y-6">
                    <div>
                        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Tchat Engine</p>
                        <h1 className="mt-4 text-4xl font-semibold text-white">Modern messaging platform</h1>
                        <p className="mt-4 text-slate-300 leading-7">
                            Production-ready messaging foundation with auth, real-time chat, admin dashboard and modern web UI.
                        </p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Link href="/login" className="rounded-2xl bg-cyan-500 px-5 py-4 text-center font-semibold text-slate-950 transition hover:bg-cyan-400">
                            Login
                        </Link>
                        <Link href="/register" className="rounded-2xl border border-slate-700 px-5 py-4 text-center text-slate-200 transition hover:border-cyan-500">
                            Register
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
