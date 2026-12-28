import type { Metadata } from "next";
import type { AppSettingsModel } from "@/generated/prisma/models";
import { LoginForm } from "@/components/sections/AdminLoginForm"
import { Gem } from "lucide-react"
import Link from "next/link";
import { getSettings} from "@/lib/data";
import { getSetting, siteConfig } from "@/content/site";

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
  <>
    <div className="flex min-h-[90vh] items-center justify-center flex-col items-center justify-center bg-none">
      <div className="flex flex-col w-full max-w-sm md:max-w-4xl">
        <Link href="/" className="flex items-center gap-2 self-center font-medium pb-5">
          <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Gem className="size-4" />
          </div>
          {siteName}
        </Link>
        <LoginForm />
      </div>
    </div>

  </>
  )
}
