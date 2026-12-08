"use client";
import { useEffect, useState } from "react";
import { LOW_STOCK, initialCategories, initialProducts, type Product } from "@/lib/data";
import Overview from "./Overview";
import OrdersView from "./OrdersView";
import ProductsView from "./ProductsView";
import CategoriesView from "./CategoriesView";
import { CategoryForm, ConfirmDelete, ProductForm, type ProductValues } from "./Modals";

type View = "overview" | "orders" | "products" | "categories";
type ModalState =
  | { type: "product"; id: number | null }
  | { type: "category"; index: number | null }
  | { type: "delete"; kind: "product"; id: number }
  | { type: "delete"; kind: "category"; index: number }
  | null;

const nav: { id: View; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "orders", label: "Orders" },
  { id: "products", label: "Products" },
  { id: "categories", label: "Categories" },
];

const meta: Record<View, [string, string]> = {
  overview: ["Overview", "How the store is doing this week."],
  orders: ["Orders", "Track, search and filter every order."],
  products: ["Product management", "Add, edit and remove products, prices and stock."],
  categories: ["Category management", "Group your products. Add, rename or remove categories."],
};

export default function Dashboard() {
  const [view, setView] = useState<View>("overview");
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [cats, setCats] = useState<string[]>(initialCategories);
  const [modal, setModal] = useState<ModalState>(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  const close = () => setModal(null);

  function toggleTheme() {
    const r = document.documentElement;
    const dark = r.dataset.theme === "dark" || (r.dataset.theme !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
    r.dataset.theme = dark ? "light" : "dark";
  }

  function saveProduct(v: ProductValues) {
    if (modal?.type !== "product") return;
    if (modal.id === null) {
      setProducts((ps) => [...ps, { id: Date.now(), sold: 0, ...v }]);
      setToast("Product added");
    } else {
      setProducts((ps) => ps.map((p) => (p.id === modal.id ? { ...p, ...v } : p)));
      setToast("Product saved");
    }
    close();
  }

  function saveCategory(name: string) {
    if (modal?.type !== "category") return;
    if (modal.index === null) {
      setCats((cs) => [...cs, name]);
      setToast("Category added");
    } else {
      const old = cats[modal.index];
      setProducts((ps) => ps.map((p) => (p.category === old ? { ...p, category: name } : p)));
      setCats((cs) => cs.map((c, i) => (i === modal.index ? name : c)));
      setToast("Category saved");
    }
    close();
  }

  function askDeleteCategory(i: number) {
    if (products.some((p) => p.category === cats[i])) return setToast("Move or delete its products first");
    setModal({ type: "delete", kind: "category", index: i });
  }

  function confirmDelete() {
    if (modal?.type !== "delete") return;
    if (modal.kind === "product") {
      setProducts((ps) => ps.filter((p) => p.id !== modal.id));
      setToast("Product deleted");
    } else {
      setCats((cs) => cs.filter((_, i) => i !== modal.index));
      setToast("Category deleted");
    }
    close();
  }

  const restock = () => {
    setProducts((ps) => ps.map((p) => (p.stock <= LOW_STOCK ? { ...p, stock: p.stock + 20 } : p)));
    setToast("Low items restocked");
  };

  const editingProduct = modal?.type === "product" && modal.id !== null ? products.find((p) => p.id === modal.id) : undefined;
  const editingCategory = modal?.type === "category" && modal.index !== null ? cats[modal.index] : undefined;

  return (
    <>
      <aside>
        <div className="brand">gen-z <span>style</span></div>
        <nav aria-label="Main">
          {nav.map((n) => (
            <button key={n.id} aria-current={view === n.id} onClick={() => setView(n.id)}>{n.label}</button>
          ))}
        </nav>
        <div className="me"><b>Store admin</b>genzstyle.store</div>
      </aside>

      <main>
        <div className="top">
          <div>
            <h1>{meta[view][0]}</h1>
            <p className="sub">{meta[view][1]}</p>
          </div>
          <div>
            <button className="btn" onClick={toggleTheme}>Switch theme</button>{" "}
            <button className="btn pri" onClick={() => setModal(view === "categories" ? { type: "category", index: null } : { type: "product", id: null })}>
              {view === "categories" ? "Add category" : "Add product"}
            </button>
          </div>
        </div>

        {view === "overview" && <Overview products={products} onViewOrders={() => setView("orders")} onRestock={restock} />}
        {view === "orders" && <OrdersView />}
        {view === "products" && (
          <ProductsView
            products={products}
            onEdit={(id) => setModal({ type: "product", id })}
            onDelete={(id) => setModal({ type: "delete", kind: "product", id })}
          />
        )}
        {view === "categories" && (
          <CategoriesView
            cats={cats}
            products={products}
            onEdit={(index) => setModal({ type: "category", index })}
            onDelete={askDeleteCategory}
          />
        )}
      </main>

      {modal?.type === "product" && <ProductForm product={editingProduct} cats={cats} onSave={saveProduct} onClose={close} />}
      {modal?.type === "category" && <CategoryForm current={editingCategory} existing={cats} onSave={saveCategory} onClose={close} />}
      {modal?.type === "delete" && (
        <ConfirmDelete
          kind={modal.kind}
          name={modal.kind === "product" ? products.find((p) => p.id === modal.id)?.name ?? "" : cats[modal.index]}
          onConfirm={confirmDelete}
          onClose={close}
        />
      )}
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}