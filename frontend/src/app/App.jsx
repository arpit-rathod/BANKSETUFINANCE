import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "../pages/Home.jsx";

function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center text-white">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-400">
        Bank Setu Finance
      </p>
      <h1 className="mt-4 text-7xl font-bold tracking-tight">404</h1>
      <h2 className="mt-3 text-2xl font-semibold">यह पेज नहीं मिला</h2>
      <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">
        हो सकता है यह लिंक बदल गया हो या पेज उपलब्ध न हो। आप होम पेज पर वापस जा सकते हैं।
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center justify-center rounded-xl bg-amber-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
      >
        होम पेज पर जाएँ
      </Link>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
