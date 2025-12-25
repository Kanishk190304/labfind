"use client";

import { useEffect, useState } from "react";
import { MapPin, Star, Phone, Mail, Globe, Clock, Filter, SortAsc, SortDesc } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { motion } from "framer-motion";
import { LabMap } from "./lab-map";
// import type { Lab } from "@/lib/data";

interface LabResultsProps {
  searchQuery?: string;
  category?: string;
  method?: string;
}

interface ApiLab {
  id: string | number;
  name: string;
  location: string;
  address: string;
  latitude: number | null;
  longitude: number | null;
  phone: string;
  email: string;
  website: string;
  workingHours: string;
  tests: string[];
  methods: string[];
}

export function LabResults({ searchQuery = "", category = "", method = "" }: LabResultsProps) {
  const [sortBy, setSortBy] = useState<"distance" | "rating" | "name">("distance");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [filterRating, setFilterRating] = useState<number>(0);
  const [filterDistance, setFilterDistance] = useState<number>(50);
  const [labs, setLabs] = useState<ApiLab[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const fetchLabs = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const params = new URLSearchParams();
        if (searchQuery) params.set("testName", searchQuery);
        if (method) params.set("method", method);

        const res = await fetch(`/api/labs/search?${params.toString()}`, {
          signal: controller.signal,
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || "Failed to load labs");
        }

        const data = (await res.json()) as { labs: ApiLab[] };
        setLabs(data.labs || []);
      } catch (err: any) {
        if (err.name === "AbortError") return;
        setError(err.message || "Failed to load labs");
      } finally {
        setIsLoading(false);
      }
    };

    void fetchLabs();

    return () => {
      controller.abort();
    };
  }, [searchQuery, method]);

  const handleSort = (newSortBy: typeof sortBy) => {
    if (sortBy === newSortBy) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(newSortBy);
      setSortOrder("asc");
    }
  };

  return (
    <div className="container py-8">
      {/* Filters and Sort */}
      <div className="mb-8">
        <Card className="p-6">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              {/* Rating Filter */}
              <Select value={filterRating.toString()} onValueChange={(value) => setFilterRating(Number(value))}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Min Rating" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Any Rating</SelectItem>
                  <SelectItem value="3">3+ Stars</SelectItem>
                  <SelectItem value="4">4+ Stars</SelectItem>
                  <SelectItem value="4.5">4.5+ Stars</SelectItem>
                </SelectContent>
              </Select>

              {/* Distance Filter */}
              <Select value={filterDistance.toString()} onValueChange={(value) => setFilterDistance(Number(value))}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Max Distance" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">Within 10 km</SelectItem>
                  <SelectItem value="25">Within 25 km</SelectItem>
                  <SelectItem value="50">Within 50 km</SelectItem>
                  <SelectItem value="100">Within 100 km</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Sort Options */}
            <div className="flex gap-2">
              <Button
                variant={sortBy === "distance" ? "default" : "outline"}
                size="sm"
                onClick={() => handleSort("distance")}
              >
                {sortBy === "distance" && sortOrder === "asc" ? <SortAsc className="h-4 w-4 mr-1" /> : <SortDesc className="h-4 w-4 mr-1" />}
                Distance
              </Button>
              <Button
                variant={sortBy === "rating" ? "default" : "outline"}
                size="sm"
                onClick={() => handleSort("rating")}
              >
                {sortBy === "rating" && sortOrder === "asc" ? <SortAsc className="h-4 w-4 mr-1" /> : <SortDesc className="h-4 w-4 mr-1" />}
                Rating
              </Button>
              <Button
                variant={sortBy === "name" ? "default" : "outline"}
                size="sm"
                onClick={() => handleSort("name")}
              >
                {sortBy === "name" && sortOrder === "asc" ? <SortAsc className="h-4 w-4 mr-1" /> : <SortDesc className="h-4 w-4 mr-1" />}
                Name
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        {isLoading ? (
          <p className="text-muted-foreground">Searching labs...</p>
        ) : error ? (
          <p className="text-sm text-red-500">{error}</p>
        ) : (
          <p className="text-muted-foreground">
            Found {labs.length} lab{labs.length !== 1 ? "s" : ""} matching your criteria
          </p>
        )}
      </div>

      {/* Lab Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {labs.map((lab, index) => (
          <motion.div
            key={lab.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={undefined} alt={lab.name} />
                      <AvatarFallback>{lab.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">{lab.name}</CardTitle>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 mr-1" />
                        {lab.location}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center text-sm font-medium">
                      <Star className="h-4 w-4 mr-1 text-yellow-500 fill-current" />
                      {/* {lab.rating} */}
                    </div>
                    {/* Distance calculation not implemented yet */}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Accreditation Badges */}
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs">
                    NABL
                  </Badge>
                </div>

                {/* Available Tests */}
                <div>
                  <h4 className="text-sm font-medium mb-2">Available Tests:</h4>
                  <div className="flex flex-wrap gap-1">
                    {lab.tests.slice(0, 3).map((test) => (
                      <Badge key={test} variant="outline" className="text-xs">
                        {test}
                      </Badge>
                    ))}
                    {lab.tests.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{lab.tests.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Contact Info */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span className="truncate">{lab.phone}</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span className="truncate">{lab.email}</span>
                  </div>
                  <div className="flex items-center">
                    <Globe className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span className="truncate">{lab.website}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span className="truncate">{lab.workingHours}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-4">
                  <Button className="flex-1">
                    View Details
                  </Button>
                  <Button variant="outline">
                    Contact
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* No Results */}
      {!isLoading && !error && labs.length === 0 && searchQuery && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold mb-2">No labs found</h3>
          <p className="text-muted-foreground mb-4">
            Try adjusting your search criteria or filters to find more results.
          </p>
          <Button onClick={() => window.location.reload()}>Clear Filters</Button>
        </motion.div>
      )}

      {/* Map */}
      {labs.length > 0 && (
        <LabMap
          labs={labs.map((lab) => ({
            id: lab.id,
            name: lab.name,
            latitude: lab.latitude,
            longitude: lab.longitude,
            address: lab.address,
            cityState: lab.location,
          }))}
        />
      )}
    </div>
  );
}
