import { Link, Route, Routes } from "react-router";

function HomePage() {
  return (
    <main className="min-h-screen bg-white p-6 text-slate-900">
      <h1 className="text-3xl font-bold">Tennis-Xpress</h1>
      <p className="mt-2">Frontend foundation is ready.</p>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Page not found</h1>
      <Link className="mt-4 inline-block underline" to="/">
        Return to the home page
      </Link>
    </main>
  );
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
