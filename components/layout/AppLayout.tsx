import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-background text-foreground flex flex-col overflow-x-hidden">
      <Header />
      <main className="flex-1 overflow-x-hidden">{children}</main>
    </div>
  );
}
