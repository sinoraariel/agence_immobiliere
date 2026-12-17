"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function ConnexionPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [erreur, setErreur] = useState<string | null>(null);
  const [chargement, setChargement] = useState(false);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErreur(null);
    setChargement(true);

    const supabase = createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password: motDePasse,
    });

    if (error || !data.user) {
      setChargement(false);
      setErreur(error?.message ?? "Connexion impossible");
      return;
    }

    const { data: profil } = await supabase
      .from("profils")
      .select("role")
      .eq("id", data.user.id)
      .maybeSingle();

    setChargement(false);
    router.push(profil?.role === "admin" ? "/admin" : "/agence");
    router.refresh();
  }

  return (
    <div className="flex justify-center px-4 py-12">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-lg border border-line bg-white p-6 shadow-sm"
      >
        <h1 className="text-2xl font-bold text-primary">Connexion</h1>

        <Input
          type="email"
          placeholder="Adresse e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          type="password"
          placeholder="Mot de passe"
          value={motDePasse}
          onChange={(e) => setMotDePasse(e.target.value)}
          required
        />

        {erreur && <p className="text-sm text-red-600">{erreur}</p>}

        <Button type="submit" disabled={chargement} className="w-full">
          {chargement ? "Connexion..." : "Se connecter"}
        </Button>

        <p className="text-sm text-muted">
          Pas encore de compte ?{" "}
          <Link href="/inscription" className="font-medium text-primary underline">
            S'inscrire
          </Link>
        </p>
      </form>
    </div>
  );
}