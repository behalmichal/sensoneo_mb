import type { FC } from "react";
import {
  ActionButton,
  SectionTitle,
  Section,
  QuickActionsWrapper,
} from "./styles";
import { Plus } from "lucide-react";

export const QuickActions: FC = () => {
  return (
    <Section title="Quick actions">
      <SectionTitle>Quick actions</SectionTitle>
      <QuickActionsWrapper>
        <ActionButton variant="outline">
          <Plus /> View all products
        </ActionButton>
        <ActionButton>
          <Plus /> Add new product
        </ActionButton>
      </QuickActionsWrapper>
    </Section>
  );
};
