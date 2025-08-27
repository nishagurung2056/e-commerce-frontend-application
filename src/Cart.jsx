import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../redux/cartSlice";

export default function Cart() {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  if (cartItems.length === 0) return <p className="p-4">Cart is empty</p>;

  return (
    <div className="p-4">
      {cartItems.map(item => (
        <div key={item.id} className="flex justify-between border p-2 mb-2">
          <span>{item.name} - ${item.price}</span>
          <button className="bg-red-500 text-white px-2" 
                  onClick={() => dispatch(removeFromCart(item.id))}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}