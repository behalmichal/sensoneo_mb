import styled from "styled-components";
import { Card } from "../card";

export const InfoCardsWrapper = styled.div({
  display: "flex",
  gap: "12px",
  width: "100%",

  "@media (max-width: 767px)": {
    flexDirection: "column",
  },
});

export const InfoCardElement = styled(Card)({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "3px",
  padding: "12px 18px",
  width: "100%",
});

export const InfoCardTitle = styled.h4({
  fontSize: "14px",
  fontWeight: "bold",
});

export const InfoCardValue = styled.span({
  fontSize: "32px",
  fontWeight: "bold",
});

export const InfoCardDescription = styled.span({
  fontSize: "12px",
  color: "#808080",
});

export const InfoCardIcon = styled.div({
  position: "absolute",
  top: "12px",
  right: "12px",
});
