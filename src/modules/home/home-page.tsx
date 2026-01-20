import { Package } from "lucide-react";

import { PageHeader } from "../../components/page-header";
import { RecentProducts } from "../../components/RecentProducts/recent-products";
import { InfoCards } from "../../components/InfoCards/info-cards";
import styled from "styled-components";
import { QuickActions } from "../../components/QuickActions/quick-actions";
import { NewProductModal } from "../../components/NewProductModal/new-product-modal";

const HomepageContentWrapper = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "24px",
});

export function HomePage() {
  return (
    <div>
      <PageHeader
        title="Deposit management dashboard"
        description="Welcome to your deposit management system. Monitor and manage your products, companies, and users."
        icon={<Package size={28} />}
      />
      <HomepageContentWrapper>
        <InfoCards />
        <QuickActions />
        <RecentProducts />
      </HomepageContentWrapper>
      <NewProductModal open={false} />
    </div>
  );
}
