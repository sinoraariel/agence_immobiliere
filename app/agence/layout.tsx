import Link from "next/link";
import Header from "@/components/layout/Header";

export default function AgenceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const lien =
    "rounded-lg px-3 py-2 font-medium text-primary hover:bg-primary-light";

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="mx-auto flex w-full max-w-6xl flex-1 gap-8 px-4 py-8">
        <aside className="w-48 shrink-0">
          <nav className="flex flex-col gap-1">
            <Link href="/agence" className={lien}>
              Tableau de bord
            </Link>
            <Link href="/agence/biens" className={lien}>
              Mes biens
            </Link>
          </nav>
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}