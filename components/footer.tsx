export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 text-center text-sm text-muted font-mono">
      © {new Date().getFullYear()} chetan sethi · built with next.js · rising, always <span className="flame">🔥</span>
    </footer>
  );
}
