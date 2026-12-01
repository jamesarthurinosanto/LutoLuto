export default function Home() {
  const appName = import.meta.env.VITE_APP_NAME;

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Welcome to {appName}</h1>
    </main>
  );
}
