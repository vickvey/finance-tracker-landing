import Header from "@/components/header";
import { GridLayout } from "@/components/grid-layout";

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen max-w-screen lg:max-w-screen-xl mx-auto">
      <GridLayout disabled />
      {/* Main Content */}
      <div className="h-full bg-gray-50">
        <Header />
        <main className="relative h-full">{children}</main>
      </div>
    </div>
  );
}
