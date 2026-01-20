import type { FC } from "react";
import {
  SectionTitle,
  ProductCard,
  ProductCardFooter,
  Section,
  Title,
  Description,
} from "./styles";
import { useHomepageContext } from "../../providers/HomepageProvider";
import { Skeleton } from "../skeleton";

export const RecentProducts: FC = () => {
  const { isValidating, products } = useHomepageContext();

  if (isValidating) {
    return <Skeleton />;
  }

  return (
    <Section title="Recent products">
      <SectionTitle>Recent products</SectionTitle>
      {products?.map((product) => (
        <ProductCard key={product.id}>
          <Title>{product.name}</Title>
          <ProductCardFooter>
            <Description>
              <span>{product.volume} &#8226;</span>
              <span>{product.deposit} deposit &#8226;</span>
              <span>{product.packaging}</span>
            </Description>
            <span>
              {new Date(product.registeredAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </ProductCardFooter>
        </ProductCard>
      ))}
    </Section>
  );
};
