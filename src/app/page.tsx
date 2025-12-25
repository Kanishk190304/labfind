import { MainLayout } from "@/components/layout/main-layout";
import { Hero } from "@/components/sections/hero";

export default function Home() {
  return (
    <MainLayout showSidebar={false}>
      <Hero />
    </MainLayout>
  );
}