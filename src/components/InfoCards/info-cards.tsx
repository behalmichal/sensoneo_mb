import type { FC } from "react";
import { InfoCardsWrapper } from "./styles";
import { Milk, CircleDashed, Building2, Users } from "lucide-react";
import { InfoCard } from "./info-card";
import { Skeleton } from "../skeleton";
import { useHomepageContext } from "../../providers/HomepageProvider";

export const InfoCards: FC<{}> = () => {
  const { isValidating, pagination, totalCompanies, totalUsers } =
    useHomepageContext();

  if (isValidating) {
    return <Skeleton />;
  }

  return (
    <InfoCardsWrapper>
      <InfoCard
        icon={<Milk />}
        title="Active products"
        value={pagination?.totalItems ?? 0}
        description="Active products in system"
      />
      <InfoCard
        icon={<CircleDashed />}
        title="Pending products"
        value={0}
        description="Products waiting for approval"
      />
      <InfoCard
        icon={<Building2 />}
        title="Companies"
        value={totalCompanies ?? 0}
        description="Registered companies"
      />
      <InfoCard
        icon={<Users />}
        title="Users"
        value={totalUsers ?? 0}
        description="Registered users"
      />
    </InfoCardsWrapper>
  );
};
