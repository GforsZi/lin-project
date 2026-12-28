import type { Metadata } from "next";
import type { AppSettingsModel } from "@/generated/prisma/models";
import { LoginForm } from "@/components/sections/UserLoginForm"
import { Gem } from "lucide-react"
import { getSettings} from "@/lib/data";
import { getSetting, siteConfig } from "@/content/site";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Givaldi Gumelar Setiawan — Portofolio Website",
  description: "Portofolio Givaldi Gumelar Setiawan — Web Developer (Backend & Full-stack) dengan fokus pada Laravel, Filament, Next.js, dan React.",
};

export default async function LoginPage() {
  const [settings] = await Promise.all([
    getSettings(),
  ]);
  const siteName = getSetting(settings, "site", "name") ?? siteConfig.name;


  return (
    <div className="flex flex-col min-h-[90vh] items-center justify-center gap-6 bg-none p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Link href="/" className="flex items-center gap-2 self-center font-medium">
          <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Gem className="size-4" />
          </div>
          {siteName}
        </Link>
        <LoginForm />
      </div>
    </div>
  )
}
