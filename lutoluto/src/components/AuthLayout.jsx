export default function AuthLayout({ title, children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-100 px-4 py-10">
      <div className="w-full max-w-md bg-white px-10 py-12 shadow-sm">
        <h1 className="mb-6 text-center text-xl font-medium text-neutral-900">{title}</h1>
        <div className="mx-auto max-w-xs">{children}</div>
      </div>
    </div>
  );
}
