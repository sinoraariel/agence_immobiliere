import { SITE_NAME, SITE_BASELINE } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <p className="text-lg font-bold text-primary">{SITE_NAME}</p>
        <p className="mt-1 text-sm text-muted">{SITE_BASELINE}</p>
        <p className="mt-6 text-xs text-muted">
          © {new Date().getFullYear()} {SITE_NAME}. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}