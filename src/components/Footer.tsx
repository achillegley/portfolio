export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 py-8 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-muted">
        <span>© {new Date().getFullYear()} Kodjo Achille Gley</span>
        <span>built with Next.js · deployed on Vercel</span>
      </div>
    </footer>
  );
}
