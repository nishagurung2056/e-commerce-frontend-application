import { useFetchProducts } from "../hooks/useFetchProducts";

export default function ProductList({ setPage, setSelectedProduct }) {
  const products = useFetchProducts();

  return (
    <div className="grid grid-cols-2 gap-4 p-4">
      {products.map(p => (
        <div key={p.id} className="border p-4 cursor-pointer" 
             onClick={() => { setSelectedProduct(p); setPage("productDetail"); }}>
          <h2 className="font-bold">{p.name}</h2>
          <p>${p.price}</p>
        </div>
      ))}
    </div>
  );
}