import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="mt-3 text-muted">That calculator, article, or download is not in the launch library.</p>
      <Link href="/" className="mt-6 inline-flex rounded-full bg-steel px-5 py-2.5 text-sm font-semibold text-white">
        Back to home
      </Link>
    </div>
  );
}
