import styled from "styled-components";
import { Card } from "../card";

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

export const ProductCard = styled.div({
  padding: "6px 18px",
});

export const Title = styled.h5({
  margin: 0,
  fontWeight: "bold",
  fontSize: "14px",
});

export const ProductCardFooter = styled.div({
  display: "flex",
  justifyContent: "space-between",
  color: "#808080",
  fontSize: "12px",
});

export const Description = styled.div({
  display: "flex",
  justifyContent: "flex-start",
  gap: "6px",
});
