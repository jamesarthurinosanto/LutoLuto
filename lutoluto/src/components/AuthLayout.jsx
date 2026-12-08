export default function AuthLayout({ title, children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4 py-10">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-line bg-white shadow-lg shadow-tomato/10">
        <div className="h-2 bg-tomato" />
        <div className="px-10 py-12">
          <h1 className="mb-6 text-center font-display text-3xl font-semibold text-ink">{title}</h1>
          <div className="mx-auto max-w-xs">{children}</div>
        </div>
      </div>
    </div>
  );
}
