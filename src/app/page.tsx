import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight">
        Restaurant WhatsApp Ordering System
      </h1>
      <p className="mt-4 text-lg text-neutral-700">
        Growth Variant MVP foundation
      </p>
      <nav className="mt-8 flex gap-4">
        <Link
          className="rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white"
          href="/menu"
        >
          Menu
        </Link>
        <Link
          className="rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium"
          href="/contact"
        >
          Contact
        </Link>
      </nav>
    </main>
  );
}

