import { MainLayout } from "@/components/layout/main-layout";
import { LabNameSearch } from "@/components/sections/lab-name-search";

export default function LabsPage() {
  return (
    <MainLayout>
      <div className="container py-8 space-y-6">
        <div className="mb-2">
          <h1 className="text-3xl font-bold tracking-tight">All Labs</h1>
          <p className="text-muted-foreground mt-2">
            Search NABL labs by name or test name.
          </p>
        </div>
        <LabNameSearch />
      </div>
    </MainLayout>
  );
}
