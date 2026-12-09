import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'System Status | 3dots',
  robots: {
    index: false,
    follow: false,
  },
};

const BUILD_TIMESTAMP = new Date().toISOString();

export default function StatusPage() {
  const formattedBuildDate = new Date(BUILD_TIMESTAMP).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'long',
    timeZone: 'UTC',
  });

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-6 py-16">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm text-center space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 border border-emerald-200">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          All Systems Normal
        </div>

        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          3dots — Live &amp; Operational
        </h1>

        <div className="pt-2 border-t border-slate-100 text-sm text-slate-500 space-y-1">
          <p className="text-xs uppercase tracking-wider text-slate-400">
            Build Date / Time (UTC)
          </p>
          <p className="font-mono text-slate-700">{formattedBuildDate}</p>
          <p className="font-mono text-xs text-slate-400">{BUILD_TIMESTAMP}</p>
        </div>
      </div>
    </main>
  );
}
