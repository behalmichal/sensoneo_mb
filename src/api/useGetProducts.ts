import { basicSwrOptions } from "../constants";
import type { ProductsData, SortOrder, SortType } from "../types";
import useSWR from "swr";

const swrOptions = {
  ...basicSwrOptions,
  onSuccess: () => {
    console.log("useGetProducts() hook finished successfully");
  },
};

function convertVolumeToLiters(volumeMl: number): string {
  if (volumeMl < 1000) {
    return `${volumeMl}ml`;
  }
  return `${(volumeMl / 1000).toFixed(2)}L`;
}

function convertCentsToDollars(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export function useGetProducts(
  page: number,
  limit: number,
  activeOnly: boolean,
  sort: SortType,
  order: SortOrder,
) {
  const { data, isValidating } = useSWR<ProductsData>(
    [page, limit, activeOnly, sort, order],
    async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/api/products?page=${page}&limit=${limit}&activeOnly=${activeOnly}&sort=${sort}&order=${order}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          },
        );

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
    throw new Error(`useGetProducts request error`);
  }

  const pagination = data?.pagination;
  const products = (data?.data || []).map((product) => ({
    ...product,
    packaging:
      product.packaging.charAt(0).toUpperCase() + product.packaging.slice(1),
    volume: convertVolumeToLiters(product.volume),
    deposit: convertCentsToDollars(product.deposit),
  }));

  return {
    pagination,
    products,
    isValidating,
  };
}
