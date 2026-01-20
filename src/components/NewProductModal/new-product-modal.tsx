import type { FC } from "react";
// import Dialog from "@mui/material/Dialog";

export const NewProductModal: FC<{ open: boolean }> = ({ open }) => {
  return (
    <dialog open={open}>
      <form method="dialog">
        <h1>New Product</h1>
        <label>Product Name:</label>
        <input type="text" name="productName" required />
        <label>Volume:</label>
        <input type="text" name="volume" required />
        <label>Deposit:</label>
        <input type="number" name="deposit" required />
        <label>Packaging:</label>
        <input type="text" name="packaging" required />
        <button type="submit">Add Product</button>
      </form>
    </dialog>
  );
};
