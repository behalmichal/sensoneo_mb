export type Product = {
  /** The auto-generated id of the product */
  id: number;
  /** ID of the company that owns the product */
  companyId: number;
  /** ID of the user who registered the product */
  registeredById: number;
  /** The product name */
  name: string;
  /** Type of packaging */
  packaging: "bottle" | "can" | "glass" | "tetra" | "other";
  /** Deposit amount in cents */
  deposit: number;
  /** Volume in milliliters */
  volume: number;
  /** When the product was registered */
  registeredAt: string;
  /** Whether the product is active */
  active?: boolean;
};

export type FormattedProduct = Omit<
  Product,
  "packaging" | "deposit" | "volume"
> & {
  /** Formatted packaging type as string */
  packaging: string;
  /** Deposit amount in cents as string */
  deposit: string;
  /** Volume in milliliters as string */
  volume: string;
};

export type PaginationInfo = {
  /** Current page number */
  currentPage?: number;
  /** Total number of pages */
  totalPages?: number;
  /** Total number of items */
  totalItems?: number;
  /** Number of items per page */
  itemsPerPage?: number;
  /** Whether there is a next page */
  hasNextPage?: boolean;
  /** Whether there is a previous page */
  hasPreviousPage?: boolean;
};

export type ProductsData = {
  success: boolean;
  data: Product[];
  pagination: PaginationInfo;
};
