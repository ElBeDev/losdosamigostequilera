import type { ReactNode } from "react";
import { RootLayout } from "@/components/Root";
import "../globals.css";

export { viewport } from "@/components/Root";

export default function Layout({ children }: { children: ReactNode }) {
  return <RootLayout lang="es">{children}</RootLayout>;
}
