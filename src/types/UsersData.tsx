export type User = {
  id: number;
  companyId: number;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
};

export type UsersData = {
  success: boolean;
  data: User[];
  total: number;
};
