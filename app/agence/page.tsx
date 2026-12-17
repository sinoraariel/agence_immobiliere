import { redirect } from "next/navigation";
import { getUserWithRole } from "@/lib/auth";

export default async function AgenceDashboardPage() {
  const { supabase, user, role } = await getUserWithRole();

  if (!user) {
    redirect("/connexion");
  }

  if (role === "admin") {
    redirect("/admin");
  }

  const { data: agence } = await supabase
    .from("agences")
    .select("nom, statut")
    .eq("owner_id", user.id)
    .maybeSingle();

  if (!agence) {
    redirect("/agence/creer");
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary">{agence.nom}</h1>

      {agence.statut === "en_attente" && (
        <p className="mt-4 rounded-lg bg-accent/10 p-4">
          Votre agence est en attente de validation par notre équipe. Vous
          pourrez publier des biens dès qu'elle sera validée.
        </p>
      )}

      {agence.statut === "suspendue" && (
        <p className="mt-4 rounded-lg bg-red-50 p-4 text-red-700">
          Votre agence est suspendue. Contactez notre équipe pour régulariser
          votre situation.
        </p>
      )}

      {agence.statut === "active" && (
        <p className="mt-4 text-muted">Bienvenue sur votre tableau de bord.</p>
      )}
    </div>
  );
}