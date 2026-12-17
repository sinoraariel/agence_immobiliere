import { SITE_BASELINE, SITE_NAME } from "@/lib/config";

export default function HomePage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 text-center">
      <h1 className="text-4xl font-bold text-primary">{SITE_NAME}</h1>
      <p className="mt-4 text-lg text-muted">{SITE_BASELINE}</p>
    </section>
  );
}