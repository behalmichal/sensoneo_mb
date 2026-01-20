export type Company = {
  /** The company id */
  id: number;
  /** The company name */
  name: string;
  /** When the company was registered */
  registeredAt: string;
};

export type CompaniesData = {
  success: boolean;
  data: Company[];
  total: number;
};
