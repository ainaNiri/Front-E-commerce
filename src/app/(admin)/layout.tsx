import Menu from "@/components/Menu";
import Navbar from "@/components/Navbar";

export default function DashboardLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="flex flex-row">
      <Menu />
      <div className="w-[84%] max-2xl:w-[92%] 2xl:w-[84%] flex flex-col">
        <Navbar />
        {children}
      </div>
    </div>
  );
}