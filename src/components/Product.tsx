import type { TProduct } from "../types";
import { useStore } from "../zustand/store";

type TProps = {
  product: TProduct;
};

const Product = ({ product }: TProps) => {
  const addProduct = useStore((store) => store.addProduct);
  const removeProduct = useStore((store) => store.removeProduct);

  return (
    <div className="flex justify-between p-3">
      <span>{product.title}</span>
      <span className="flex gap-3">
        <button
          onClick={() => removeProduct(product.id)}
          disabled={product.quantity < 1}>
          -
        </button>
        <span>{product.quantity}</span>
        <button onClick={() => addProduct(product.id)}>+</button>
      </span>
    </div>
  );
};

export default Product;
