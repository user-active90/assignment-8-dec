import { LOW_STOCK, money, type Product } from "@/lib/data";

export default function ProductsView({ products, onEdit, onDelete }: { products: Product[]; onEdit: (id: number) => void; onDelete: (id: number) => void }) {
  return (
    <div className="card scroll">
      <table>
        <thead>
          <tr><th>Product</th><th>Category</th><th>Price</th><th>In stock</th><th>Sold</th><th></th></tr>
        </thead>
        <tbody>
          {products.length ? products.map((p) => (
            <tr key={p.id}>
              <td><b>{p.name}</b></td>
              <td>{p.category}</td>
              <td>{money(p.price)}</td>
              <td className={p.stock <= LOW_STOCK ? "low" : ""}>{p.stock}{p.stock <= LOW_STOCK ? " · low" : ""}</td>
              <td>{p.sold}</td>
              <td className="act">
                <button className="btn sm" onClick={() => onEdit(p.id)}>Edit</button>{" "}
                <button className="btn sm" onClick={() => onDelete(p.id)}>Delete</button>
              </td>
            </tr>
          )) : (
            <tr><td colSpan={6} className="empty">No products yet.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}