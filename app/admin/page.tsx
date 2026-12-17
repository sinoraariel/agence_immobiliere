import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import Button from "@/components/ui/Button";

const libelles: Record<string, string> = {
  en_attente: "En attente",
  active: "Active",
  suspendue: "Suspendue",
};

async function changerStatut(formData: FormData) {
  "use server";
  const id = String(formData.get("id"));
  const statut = String(formData.get("statut"));

  const supabase = await createClient();
  const { error } = await supabase.rpc("changer_statut_agence", {
    p_agence_id: id,
    p_statut: statut,
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin");
}

export default async function AdminAgencesPage() {
  const supabase = await createClient();
  const { data: agences, error } = await supabase
    .from("agences")
    .select("id, nom, ville, telephone, email, statut")
    .order("created_at", { ascending: false });

  if (error) {
    return <p className="text-red-600">Erreur : {error.message}</p>;
  }

  const liste = agences ?? [];

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary">Agences</h1>

      {liste.length === 0 ? (
        <p className="mt-6 text-muted">Aucune agence inscrite pour l'instant.</p>
      ) : (
        <ul className="mt-6 divide-y divide-line rounded-lg border border-line bg-white">
          {liste.map((a) => (
            <li
              key={a.id}
              className="flex flex-wrap items-center justify-between gap-4 p-4"
            >
              <div>
                <p className="font-medium">{a.nom}</p>
                <p className="text-sm text-muted">
                  {a.ville} · {a.telephone}
                  {a.email ? ` · ${a.email}` : ""}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="rounded-full bg-primary-light px-3 py-1 text-xs font-medium text-primary">
                  {libelles[a.statut] ?? a.statut}
                </span>

                {a.statut !== "active" && (
                  <form action={changerStatut}>
                    <input type="hidden" name="id" value={a.id} />
                    <input type="hidden" name="statut" value="active" />
                    <Button type="submit" variant="accent">
                      Valider
                    </Button>
                  </form>
                )}

                {a.statut === "active" && (
                  <form action={changerStatut}>
                    <input type="hidden" name="id" value={a.id} />
                    <input type="hidden" name="statut" value="suspendue" />
                    <Button type="submit" variant="outline">
                      Suspendre
                    </Button>
                  </form>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}