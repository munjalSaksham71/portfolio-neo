import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center container_x">
      <div className="text-center max-w-lg">
        <p className="eyebrow mb-6">[ 404 ]</p>
        <h1 className="font-display text-display-md tracking-tightest leading-[0.9] mb-6">
          Lost in the <span className="italic text_gradient_molten">noise.</span>
        </h1>
        <p className="text-text_secondary mb-10">
          That page does not exist. Or it does, but you and I cannot find it from here.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-accent_molten text-accent_molten hover:bg-accent_molten hover:text-bg-base transition-colors font-mono text-sm uppercase tracking-eyebrow"
        >
          Take me home
        </Link>
      </div>
    </main>
  );
}
