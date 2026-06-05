export default function Changelog() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 py-20 px-4">
      <div className="max-w-3xl mx-auto prose dark:prose-invert">
        <h1 className="text-4xl font-extrabold mb-8">Changelog</h1>
        <section><h3 className="text-xl font-bold border-b pb-2 mb-4">v1.0.0 (June 5, 2026)</h3><ul className="list-disc pl-6 space-y-2"><li><strong>Architecture:</strong> Next.js 15 App Router with src/ folder, Tailwind CSS v4.</li><li><strong>Sync Engine:</strong> Google Sheets API via Service Account with row identity enforcement.</li><li><strong>UI:</strong> TanStack Table v8 + Virtual for 100k+ row performance.</li><li><strong>Payments:</strong> Lipia Online M-Pesa for product tables layout.</li></ul></section>
      </div>
    </div>
  );
}