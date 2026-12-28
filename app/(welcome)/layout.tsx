import { Footer } from "@/components/layouts/navigations/Footer";
import { Navbar } from "@/components/layouts/navigations/Navbar";
import { BreadcrumbProvider } from "@/components/layouts/providers/BreadcrumbProvider";
import NavLink from "@/components/layouts/navigations/NavLink";
import { ClientProviders } from "@/components/layouts/providers/ClientProviders";
import { getSettings } from "@/lib/data";

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();

  return (
  <>
    <ClientProviders/>
    <Navbar settings={settings} />
    <BreadcrumbProvider
      initialItems={[
        { id: "model", label: "Model" },
        { id: "experiences", label: "Experiences" },
        { id: "contact", label: "Contact" },
      ]}
    >
      <NavLink/>
      {children}
      <Footer settings={settings} />
    </BreadcrumbProvider>
  </>
  )
}
