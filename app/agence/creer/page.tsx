"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function CreerAgencePage() {
  const router = useRouter();
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [ville, setVille] = useState("Douala");
  const [description, setDescription] = useState("");
  const [erreur, setErreur] = useState<string | null>(null);
  const [chargement, setChargement] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErreur(null);
    setChargement(true);

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/connexion");
      return;
    }

    const { error } = await supabase.from("agences").insert({
      owner_id: user.id,
      nom,
      telephone,
      email: email || null,
      ville,
      description: description || null,
      statut: "en_attente",
    });

    setChargement(false);

    if (error) {
      setErreur(error.message);
      return;
    }

    router.push("/agence");
    router.refresh();
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-bold text-primary">
        Créer le profil de votre agence
      </h1>
      <p className="mt-2 text-muted">
        Ces informations seront visibles sur vos annonces. Notre équipe validera
        votre agence avant la publication de vos biens.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <Input
          placeholder="Nom de l'agence"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />
        <Input
          type="tel"
          placeholder="Téléphone"
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
          required
        />
        <Input
          type="email"
          placeholder="E-mail de contact (facultatif)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          placeholder="Ville"
          value={ville}
          onChange={(e) => setVille(e.target.value)}
          required
        />
        <textarea
          placeholder="Présentation de l'agence (facultatif)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          className="w-full rounded-lg border border-line bg-white px-3 py-2 text-ink placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
        />

        {erreur && <p className="text-sm text-red-600">{erreur}</p>}

        <Button type="submit" disabled={chargement}>
          {chargement ? "Création..." : "Créer mon agence"}
        </Button>
      </form>
    </div>
  );
}