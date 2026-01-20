import type { FC } from "react";
import {
  InfoCardElement,
  InfoCardDescription,
  InfoCardIcon,
  InfoCardsWrapper,
  InfoCardTitle,
  InfoCardValue,
} from "./styles";

export const InfoCard: FC<{
  icon: React.ReactNode;
  title: string;
  value: number;
  description: string;
}> = ({ icon, title, value, description }) => {
  return (
    <InfoCardsWrapper>
      <InfoCardElement>
        <InfoCardIcon>{icon}</InfoCardIcon>
        <InfoCardTitle>{title}</InfoCardTitle>
        <InfoCardValue>{value}</InfoCardValue>
        <InfoCardDescription>{description}</InfoCardDescription>
      </InfoCardElement>
    </InfoCardsWrapper>
  );
};
