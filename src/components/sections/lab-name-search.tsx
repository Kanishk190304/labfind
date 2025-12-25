"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Labs2Row {
  id: number;
  lab_name: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  phone?: string;
  email?: string;
}

export function LabNameSearch() {
  const [query, setQuery] = useState("");
  const [labs, setLabs] = useState<Labs2Row[]>([]);
  const [suggestions, setSuggestions] = useState<Labs2Row[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch suggestions as user types
  useEffect(() => {
    const controller = new AbortController();

    const run = async () => {
      if (!query) {
        setSuggestions([]);
        return;
      }

      try {
        setError(null);
        const res = await fetch(`/api/labs2/search?q=${encodeURIComponent(query)}`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || "Failed to search labs");
        }
        const data = (await res.json()) as { labs: Labs2Row[] };
        setSuggestions(data.labs);
      } catch (err: any) {
        if (err.name === "AbortError") return;
        setError(err.message || "Failed to search labs");
      }
    };

    const timeout = setTimeout(() => {
      void run();
    }, 200);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [query]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`/api/labs2/search?q=${encodeURIComponent(query)}`);
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to search labs");
      }
      const data = (await res.json()) as { labs: Labs2Row[] };
      setLabs(data.labs);
    } catch (err: any) {
      setError(err.message || "Failed to search labs");
    } finally {
      setLoading(false);
    }
  };

  const useSuggestion = (name: string) => {
    setQuery(name);
    setSuggestions([]);
    void (async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`/api/labs2/search?q=${encodeURIComponent(name)}`);
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || "Failed to search labs");
        }
        const data = (await res.json()) as { labs: Labs2Row[] };
        setLabs(data.labs);
      } catch (err: any) {
        setError(err.message || "Failed to search labs");
      } finally {
        setLoading(false);
      }
    })();
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="relative max-w-xl">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by lab name..."
          className="pl-10"
        />
        {suggestions.length > 0 && (
          <div className="absolute z-20 mt-1 w-full rounded-md border bg-background shadow">
            {suggestions.map((lab) => (
              <button
                key={lab.id}
                type="button"
                onClick={() => useSuggestion(lab.lab_name)}
                className="block w-full text-left px-3 py-2 text-sm hover:bg-accent"
              >
                {lab.lab_name}
              </button>
            ))}
          </div>
        )}
      </form>

      {error && <p className="text-sm text-red-500">{error}</p>}
      {loading && <p className="text-sm text-muted-foreground">Searching labs...</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {labs.map((lab) => (
          <Card key={lab.id}>
            <CardHeader>
              <CardTitle>{lab.lab_name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm text-muted-foreground">
              {lab.address && <p>{lab.address}</p>}
              <p>
                {[lab.city, lab.state, lab.pincode].filter(Boolean).join(", ")}
              </p>
              {lab.phone && <p>Phone: {lab.phone}</p>}
              {lab.email && <p>Email: {lab.email}</p>}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}


