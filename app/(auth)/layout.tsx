import BlockOne from "@/components/background/Blocksone";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      {/* <BlockOne/> */}
      <main className="flex-1 p-6">{children}</main>
    </div>
  )
}
