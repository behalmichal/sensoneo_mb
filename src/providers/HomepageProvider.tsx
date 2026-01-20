import {
  createContext,
  useContext,
  useMemo,
  type FC,
  type PropsWithChildren,
} from "react";
import { useGetCompanies, useGetProducts, useGetUsers } from "../api";
import { PRODUCTS_PER_PAGE_HOMEPAGE } from "../constants";
import type { PaginationInfo, FormattedProduct } from "../types";

export type HomepageContext = {
  isValidating: boolean;
  pagination?: PaginationInfo;
  products: FormattedProduct[];
  totalCompanies?: number;
  totalUsers?: number;
};

export const HomepageProvider: FC<PropsWithChildren> = ({ children }) => {
  const {
    pagination,
    products,
    isValidating: isValidatingProducts,
  } = useGetProducts(
    0,
    PRODUCTS_PER_PAGE_HOMEPAGE,
    true,
    "registeredAt",
    "desc",
  );

  const { totalCompanies, isValidating: isValidatingCompanies } =
    useGetCompanies();

  const { totalUsers, isValidating: isValidatingUsers } = useGetUsers();

  const isValidating =
    isValidatingProducts || isValidatingCompanies || isValidatingUsers;

  const contextValue = useMemo<HomepageContext>(
    () => ({
      isValidating,
      pagination,
      products,
      totalCompanies,
      totalUsers,
    }),
    [isValidating, pagination, products, totalCompanies, totalUsers],
  );

  return (
    <homepageContext.Provider value={contextValue}>
      {children}
    </homepageContext.Provider>
  );
};

export const homepageContext = createContext<HomepageContext | undefined>(
  undefined,
);

export const useHomepageContext = () => {
  const ctx = useContext(homepageContext);
  if (!ctx) {
    throw new Error(
      "useHomepageContext must be used within a HomepageProvider",
    );
  }

  return ctx;
};
