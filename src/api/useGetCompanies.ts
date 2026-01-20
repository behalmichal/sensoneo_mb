import type { CompaniesData } from "../types";
import { basicSwrOptions } from "../constants";
import useSWR from "swr";

const swrOptions = {
  ...basicSwrOptions,
  onSuccess: () => {
    console.log("useGetCompanies() hook finished successfully");
  },
};

export function useGetCompanies() {
  const { data, isValidating } = useSWR<CompaniesData>(
    "/api/companies",
    async () => {
      try {
        const response = await fetch(`http://localhost:3001/api/companies`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
      } catch (error) {
        console.error("Failed to fetch products:", error);
        throw error;
      }
    },
    swrOptions,
  );

  if (data?.success === false) {
    throw new Error(`useGetCompanies request error`);
  }

  // TODO: Add alerts for errors via alert components

  return {
    companies: data?.data ?? [],
    totalCompanies: data?.total ?? 0,
    isValidating,
  };
}
