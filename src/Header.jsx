export default function Header({ setPage }) {
  return (
    <header className="bg-blue-500 text-white p-4 flex justify-around">
      <button onClick={() => setPage("products")}>Products</button>
      <button onClick={() => setPage("cart")}>Cart</button>
      <button onClick={() => setPage("checkout")}>Checkout</button>
    </header>
  );
}