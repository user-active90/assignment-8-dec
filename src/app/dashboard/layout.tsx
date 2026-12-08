"use client";

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <a href="/dashboard" className="sidebar-brand">
          PROBLEM<span>SOLVER.</span>
          <small>Admin Dashboard</small>
        </a>
        <nav className="sidebar-nav">
          <a href="/dashboard" className="nav-link active">
            <span className="nav-icon">📊</span> Dashboard
          </a>
          <a href="/dashboard/products" className="nav-link">
            <span className="nav-icon">📦</span> Products
          </a>
          <a href="/dashboard/products/add" className="nav-link">
            <span className="nav-icon">➕</span> Add Product
          </a>
        </nav>
        <div className="sidebar-footer">
          <form
            action="/api/auth/signout"
            method="POST"
            onSubmit={(e) => {
              e.preventDefault();
              fetch("/api/auth/signout", { method: "POST" }).then(() => {
                window.location.pathname = "/signin";
              });
            }}
          >
            <button type="submit" className="nav-link signout-link">
              <span className="nav-icon">🚪</span> Sign Out
            </button>
          </form>
        </div>
      </aside>

      <div className="dashboard-main">
        <header className="dashboard-header">
          <h2 className="dashboard-title">Dashboard</h2>
        </header>
        <main className="dashboard-content">{children}</main>
      </div>
    </div>
  );
}
