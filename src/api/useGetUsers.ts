import type { UsersData } from "../types";
import { basicSwrOptions } from "../constants";
import useSWR from "swr";

const swrOptions = {
  ...basicSwrOptions,
  onSuccess: () => {
    console.log("useGetUsers() hook finished successfully");
  },
};

export function useGetUsers() {
  const { data, isValidating } = useSWR<UsersData>(
    "/api/users",
    async () => {
      try {
        const response = await fetch(`http://localhost:3001/api/users`, {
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
    throw new Error(`useGetUsers request error`);
  }

  return {
    users: data?.data ?? [],
    totalUsers: data?.total ?? 0,
    isValidating,
  };
}
