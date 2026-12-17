import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function MesBiensPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/connexion");
  }

  const { data: biens, error } = await supabase
    .from("biens")
    .select("id, titre, type_bien, type_offre, prix, statut")
    .order("created_at", { ascending: false });

  if (error) {
    return <p className="text-red-600">Erreur : {error.message}</p>;
  }

  const liste = biens ?? [];

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary">Mes biens</h1>

      {liste.length === 0 ? (
        <p className="mt-6 text-muted">
          Vous n'avez pas encore publié de bien.
        </p>
      ) : (
        <ul className="mt-6 divide-y divide-line rounded-lg border border-line bg-white">
          {liste.map((b) => (
            <li key={b.id} className="flex items-center justify-between p-4">
              <div>
                <p className="font-medium">{b.titre}</p>
                <p className="text-sm text-muted">
                  {b.type_bien} · {b.type_offre} ·{" "}
                  {Number(b.prix).toLocaleString("fr-FR")} FCFA
                </p>
              </div>
              <span className="rounded-full bg-primary-light px-3 py-1 text-xs font-medium text-primary">
                {b.statut}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}