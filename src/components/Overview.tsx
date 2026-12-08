import { LOW_STOCK, money, type Product } from "@/lib/data";

export default function Overview({ products, onViewOrders, onRestock }: { products: Product[]; onViewOrders: () => void; onRestock: () => void }) {
  const low = products.filter((p) => p.stock <= LOW_STOCK);
  return (
    <div>
      <div className="kpis">
        <div className="card kpi"><small>Products</small><strong>{products.length}</strong></div>
        <div className="card kpi"><small>Low stock</small><strong>{low.length}</strong></div>
        <div className="card kpi"><small>Revenue (sample)</small><strong>Rs 4.2M</strong></div>
        <div className="card kpi"><small>Orders</small><strong>8</strong></div>
      </div>
      <div className="grid">
        <div className="card">
          <div className="head"><h2>Low stock items</h2><button className="btn sm" onClick={onRestock}>Restock low</button></div>
          <ul className="list">
            {low.length ? low.map((p) => (
              <li key={p.id}><div className="row2"><b>{p.name}</b><span className="low">{p.stock} left</span></div></li>
            )) : <li className="empty">All stocked.</li>}
          </ul>
        </div>
        <div className="card">
          <div className="head"><h2>Quick actions</h2></div>
          <button className="btn" onClick={onViewOrders}>View orders</button>
        </div>
      </div>
    </div>
  );
}