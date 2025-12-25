"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { MainLayout } from "@/components/layout/main-layout";
import { LabResults } from "@/components/sections/lab-results";

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";
  const method = searchParams.get("method") || "";

  return (
    <LabResults 
      searchQuery={query}
      category={category}
      method={method}
    />
  );
}

export default function SearchPage() {
  return (
    <MainLayout>
      <Suspense fallback={<div>Loading...</div>}>
        <SearchContent />
      </Suspense>
    </MainLayout>
  );
}
