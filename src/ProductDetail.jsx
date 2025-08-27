import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

export default function ProductDetail({ product }) {
  const dispatch = useDispatch();
  if (!product) return <p>Select a product to see details</p>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold">{product.name}</h2>
      <p className="text-lg">${product.price}</p>
      <button 
        className="bg-green-500 text-white px-4 py-2 mt-2"
        onClick={() => dispatch(addToCart(product))}
      >
        Add to Cart
      </button>
    </div>
  );
}