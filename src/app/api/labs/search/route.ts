import { NextRequest, NextResponse } from "next/server";
import { mockLabs } from "@/lib/data";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const testName = (searchParams.get("testName") || "").trim().toLowerCase();
  const method = (searchParams.get("method") || "").trim().toLowerCase();

  try {
    // Filter labs based on test name and method
    let filteredLabs = mockLabs;

    if (testName) {
      filteredLabs = filteredLabs.filter((lab) =>
        lab.tests.some((test) => test.toLowerCase().includes(testName))
      );
    }

    if (method) {
      filteredLabs = filteredLabs.filter((lab) =>
        lab.methods.some((m) => m.toLowerCase().includes(method))
      );
    }

    // Convert to API format
    const labs = filteredLabs.map((lab) => {
      // Extract city and state from location string
      const [city, state] = lab.location.split(", ").map((s) => s.trim());
      
      return {
        id: lab.id,
        name: lab.name,
        location: lab.location,
        address: lab.address,
        latitude: null, // Mock data doesn't have coordinates
        longitude: null,
        phone: lab.phone,
        email: lab.email,
        website: lab.website,
        workingHours: lab.workingHours,
        tests: lab.tests,
        methods: lab.methods,
      };
    });

    return NextResponse.json({ labs });
  } catch (error) {
    console.error("[labs/search] Error:", error);
    return NextResponse.json(
      { error: "Failed to search labs" },
      { status: 500 },
    );
  }
}


