import { orders } from "@/lib/data";

export default function OrdersView() {
  return (
    <div className="card scroll">
      <table>
        <thead>
          <tr><th>Order</th><th>Customer</th><th>Item</th><th>City</th><th>Total</th><th>Status</th></tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td><b>{o.id}</b></td>
              <td>{o.customer}</td>
              <td>{o.item}</td>
              <td>{o.city}</td>
              <td>Rs {o.total.toLocaleString()}</td>
              <td><span className={`pill ${o.status}`}>{o.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}