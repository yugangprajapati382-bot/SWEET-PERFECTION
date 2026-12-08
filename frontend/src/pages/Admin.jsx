import { useState } from "react";
import useFetch from "../hooks/useFetch.js";
import usePageTitle from "../hooks/usePageTitle.js";
import { money } from "../services/api.js";
import AdminProducts from "../components/admin/AdminProducts.jsx";
import AdminCategories from "../components/admin/AdminCategories.jsx";
import AdminOrders from "../components/admin/AdminOrders.jsx";
import AdminCustomers from "../components/admin/AdminCustomers.jsx";
import AdminMessages from "../components/admin/AdminMessages.jsx";

const TABS = [["products", "Products", AdminProducts], ["categories", "Categories", AdminCategories], ["orders", "Orders", AdminOrders], ["customers", "Customers", AdminCustomers], ["messages", "Messages", AdminMessages]];

export default function Admin() {
  usePageTitle("Admin");
  const [tab, setTab] = useState("products");
  const { data: s, reload } = useFetch("/admin/stats");
  const Active = TABS.find((t) => t[0] === tab)[2];

  return (
    <div className="page">
      <section className="sec">
        <h1 className="page-title">Admin dashboard</h1>
        <div className="stats">
          {[["Revenue", s ? money(s.revenue) : "…"], ["Orders", s?.orders ?? "…"], ["Customers", s?.customers ?? "…"], ["Products", s?.products ?? "…"], ["Unread messages", s?.unread ?? "…"]].map(([k, v]) => (
            <div className="stat" key={k}><span className="muted small">{k}</span><strong>{v}</strong></div>
          ))}
        </div>
        <div className="tabs" role="tablist">
          {TABS.map(([id, label]) => <button key={id} role="tab" aria-selected={tab === id} className={`chip ${tab === id ? "on" : ""}`} onClick={() => setTab(id)}>{label}</button>)}
        </div>
        <Active onChange={reload} />
      </section>
    </div>
  );
}
