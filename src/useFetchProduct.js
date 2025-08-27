import { useState, useEffect } from "react";

export const useFetchProducts = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    setProducts([
      { id: 1, name: "Shirt", price: 25 },
      { id: 2, name: "Shoes", price: 50 },
      { id: 3, name: "Hat", price: 15 },
    ]);
  }, []);
  return products;
};