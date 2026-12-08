import type { Product } from "@/lib/data";

export default function CategoriesView({ cats, products, onEdit, onDelete }: { cats: string[]; products: Product[]; onEdit: (i: number) => void; onDelete: (i: number) => void }) {
  return (
    <div className="card scroll">
      <table>
        <thead>
          <tr><th>Category</th><th>Products</th><th></th></tr>
        </thead>
        <tbody>
          {cats.length ? cats.map((c, i) => (
            <tr key={c}>
              <td><b>{c}</b></td>
              <td>{products.filter((p) => p.category === c).length}</td>
              <td className="act">
                <button className="btn sm" onClick={() => onEdit(i)}>Rename</button>{" "}
                <button className="btn sm" onClick={() => onDelete(i)}>Delete</button>
              </td>
            </tr>
          )) : (
            <tr><td colSpan={3} className="empty">No categories yet.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}