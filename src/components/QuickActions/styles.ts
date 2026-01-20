import styled from "styled-components";
import { Card } from "../card";
import { Button } from "../button";

export const Section = styled(Card)({
  padding: "10px 0",
});

export const SectionTitle = styled.h2({
  padding: "6px 18px",
  marginBottom: "10px",
  borderBottom: "1px solid #e0e0e0",
  fontWeight: "bold",
  fontSize: "18px",
});

export const QuickActionsWrapper = styled.div({
  display: "flex",
  justifyContent: "flex-start",
  gap: "12px",
  width: "100%",
  padding: "6px 18px",
});

export const ActionButton = styled(Button)({
  cursor: "pointer",

  "&:hover": {
    opacity: 0.8,
  },
});
