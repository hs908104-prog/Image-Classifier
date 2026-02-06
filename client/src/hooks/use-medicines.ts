import { useQuery } from "@tanstack/react-query";
import { api, buildUrl, type MedicineResponse } from "@shared/routes";

interface UseMedicinesOptions {
  q?: string;
  ageGroup?: string;
  enabled?: boolean;
}

export function useMedicines({ q, ageGroup, enabled = true }: UseMedicinesOptions = {}) {
  const queryParams = new URLSearchParams();
  if (q) queryParams.append("q", q);
  if (ageGroup && ageGroup !== "all") queryParams.append("ageGroup", ageGroup);

  const url = `${api.medicines.list.path}?${queryParams.toString()}`;

  return useQuery({
    queryKey: [api.medicines.list.path, { q, ageGroup }],
    queryFn: async () => {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch medicines");
      return api.medicines.list.responses[200].parse(await res.json());
    },
    enabled,
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
  });
}

export function useMedicine(id: number) {
  return useQuery({
    queryKey: [api.medicines.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.medicines.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch medicine details");
      return api.medicines.get.responses[200].parse(await res.json());
    },
  });
}
