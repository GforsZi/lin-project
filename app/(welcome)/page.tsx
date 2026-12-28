import type { Metadata } from "next";
import AboutCard from "@/components/sections/AboutCard";
import Experiences from "@/components/sections/Experiences";
import ModelShowcase from "@/components/sections/ModelShowcase";
import { Separator } from "@/components/ui/separator";
import { getExperiences, getSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Givaldi Gumelar Setiawan — Portofolio Website",
  description: "Portofolio Givaldi Gumelar Setiawan — Web Developer (Backend & Full-stack) dengan fokus pada Laravel, Filament, Next.js, dan React.",
};

export default async function Home() {
  const [settings, experiences] = await Promise.all([
    getSettings(),
    getExperiences(),
  ]);

  return (
    <>
      <ModelShowcase modelUrl="/yamaha-nvl.glb" />
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-12 px-4 py-16 sm:px-8">
        <Separator />
        <AboutCard settings={settings} />
        <Separator />
        <Experiences experiences={experiences} />
      </div>
    </>
  );
}
