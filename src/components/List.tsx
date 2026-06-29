import { useEffect } from "react";
import { useStore } from "../zustand/store";
import Product from "./Product";

const List = () => {
  // const { products, isLoading, error, fetchProducts } = useStore(
  //   (store) => store,
  // );
  const products = useStore((store) => store.products);
  const isLoading = useStore((store) => store.isLoading);
  const error = useStore((store) => store.error);
  const fetchProducts = useStore((store) => store.fetchProducts);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      {products.map((p) => {
        return <Product key={p.id} product={p} />;
      })}
    </div>
  );
};

export default List;
