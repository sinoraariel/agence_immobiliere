import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getUserWithRole } from "@/lib/auth";
import { SITE_NAME } from "@/lib/config";
import Button from "@/components/ui/Button";

async function deconnexion() {
  "use server";
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

export default async function Header() {
  const { user, role } = await getUserWithRole();
  const espace = role === "admin" ? "/admin" : "/agence";

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-bold text-primary">
          {SITE_NAME}
        </Link>

        <nav className="flex items-center gap-3">
          {user ? (
            <>
              <Link
                href={espace}
                className="font-medium text-primary hover:underline"
              >
                Mon espace
              </Link>
              <form action={deconnexion}>
                <Button type="submit" variant="outline">
                  Déconnexion
                </Button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/connexion"
                className="font-medium text-primary hover:underline"
              >
                Connexion
              </Link>
              <Link
                href="/inscription"
                className="rounded-lg bg-accent px-4 py-2 font-semibold text-ink transition-colors hover:bg-accent-dark hover:text-white"
              >
                Inscrire mon agence
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}