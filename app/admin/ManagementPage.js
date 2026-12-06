"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Plus,
  Search,
  Pencil,
  Trash2,
  Download,
  X,
  Package,
  Users,
  ShoppingBag,
  Boxes,
  TicketPercent,
  Receipt,
  CreditCard,
  Star,
  ChartNoAxesCombined,
  Bell,
} from "lucide-react";
import "./management.css";

const CONFIG = {
  products: {
    title: "Product Management",
    desc: "Manage your banana fibre products.",
    columns: ["Product Name", "Category", "Price", "Stock", "Status"],
    rows: [
      {
        name: "Banana Fibre Handbag",
        category: "Bags",
        price: "1299",
        stock: "24",
        status: "Active",
      },
      {
        name: "Natural Table Mat",
        category: "Home Decor",
        price: "499",
        stock: "40",
        status: "Active",
      },
    ],
    fields: ["name", "category", "price", "stock", "status"],
  },
  orders: {
    title: "Order Management",
    desc: "View and update customer orders.",
    columns: ["Order ID", "Customer", "Total", "Date", "Status"],
    rows: [
      {
        name: "#BF1001",
        category: "Raju",
        price: "1299",
        stock: "05 Dec 2026",
        status: "Pending",
      },
      {
        name: "#BF1002",
        category: "Ravi",
        price: "899",
        stock: "04 Dec 2026",
        status: "Delivered",
      },
    ],
    fields: ["name", "category", "price", "stock", "status"],
  },
  customers: {
    title: "Customer Management",
    desc: "Manage customer information.",
    columns: ["Customer Name", "Email", "Phone", "Orders", "Status"],
    rows: [
      {
        name: "Raju",
        category: "Raju@example.com",
        price: "9876543210",
        stock: "3",
        status: "Active",
      },
      {
        name: "Ravi",
        category: "Ravi@example.com",
        price: "9876501234",
        stock: "1",
        status: "Active",
      },
    ],
    fields: ["name", "category", "price", "stock", "status"],
  },
  inventory: {
    title: "Inventory Management",
    desc: "Track stock levels and availability.",
    columns: ["Product", "Category", "Price", "Quantity", "Status"],
    rows: [
      {
        name: "Banana Fibre Bag",
        category: "Bags",
        price: "1299",
        stock: "24",
        status: "In Stock",
      },
      {
        name: "Banana Fibre Basket",
        category: "Decor",
        price: "799",
        stock: "5",
        status: "Low Stock",
      },
    ],
    fields: ["name", "category", "price", "stock", "status"],
  },
  coupons: {
    title: "Coupons & Offers",
    desc: "Create and manage discount coupons.",
    columns: ["Coupon Code", "Discount", "Minimum Order", "Expiry", "Status"],
    rows: [
      {
        name: "WELCOME10",
        category: "10%",
        price: "500",
        stock: "31 Dec 2026",
        status: "Active",
      },
      {
        name: "NATURE20",
        category: "20%",
        price: "1000",
        stock: "15 Dec 2026",
        status: "Active",
      },
    ],
    fields: ["name", "category", "price", "stock", "status"],
  },
  "bill-settings": {
    title: "Bill Settings",
    desc: "Configure invoice and business details.",
    columns: ["Setting", "Value", "Description"],
    rows: [
      {
        name: "Business Name",
        category: "BANANA FIBRE",
        price: "-",
        stock: "Displayed on invoice",
        status: "Active",
      },
      {
        name: "Invoice Prefix",
        category: "BF",
        price: "-",
        stock: "Invoice number prefix",
        status: "Active",
      },
      {
        name: "GST",
        category: "Enabled",
        price: "-",
        stock: "Tax configuration",
        status: "Active",
      },
    ],
    fields: ["name", "category", "price", "stock", "status"],
  },
  payments: {
    title: "Payment Management",
    desc: "Review customer payment records.",
    columns: ["Payment ID", "Customer", "Amount", "Method", "Status"],
    rows: [
      {
        name: "PAY1001",
        category: "Raju",
        price: "1299",
        stock: "UPI",
        status: "Success",
      },
      {
        name: "PAY1002",
        category: "Ravi",
        price: "899",
        stock: "Card",
        status: "Pending",
      },
    ],
    fields: ["name", "category", "price", "stock", "status"],
  },
  reviews: {
    title: "Reviews & Ratings",
    desc: "Manage product feedback.",
    columns: ["Customer", "Product", "Rating", "Review", "Status"],
    rows: [
      {
        name: "Raju",
        category: "Handbag",
        price: "5",
        stock: "Beautiful quality",
        status: "Approved",
      },
      {
        name: "Ravi",
        category: "Table Mat",
        price: "4",
        stock: "Good product",
        status: "Pending",
      },
    ],
    fields: ["name", "category", "price", "stock", "status"],
  },
  reports: {
    title: "Reports & Analytics",
    desc: "Overview of store performance.",
    columns: ["Report", "Period", "Value", "Generated", "Status"],
    rows: [
      {
        name: "Sales Report",
        category: "This Month",
        price: "₹24,500",
        stock: "05 Dec 2026",
        status: "Ready",
      },
      {
        name: "Orders Report",
        category: "This Week",
        price: "18",
        stock: "05 Dec 2026",
        status: "Ready",
      },
    ],
    fields: ["name", "category", "price", "stock", "status"],
  },
  notification: {
    title: "Notification Management",
    desc: "Manage store announcements.",
    columns: ["Title", "Message", "Audience", "Date", "Status"],
    rows: [
      {
        name: "New Year Offer",
        category: "Enjoy our offer",
        price: "All Customers",
        stock: "05 Dec 2026",
        status: "Active",
      },
    ],
    fields: ["name", "category", "price", "stock", "status"],
  },
};

const EMPTY = {
  name: "",
  category: "",
  price: "",
  stock: "",
  status: "Active",
};

export default function ManagementPage({ module }) {
  const config = CONFIG[module] || CONFIG.products;
  const [rows, setRows] = useState(config.rows);
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(-1);
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`banafibre_${module}`);
      setRows(saved ? JSON.parse(saved) : config.rows);
    } catch {
      setRows(config.rows);
    }
  }, [module]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(`banafibre_${module}`, JSON.stringify(rows));
    }
  }, [rows, module]);

  const filtered = useMemo(
    () =>
      rows.filter((row) =>
        Object.values(row)
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [rows, query],
  );

  function openAdd() {
    setEditing(-1);
    setForm(EMPTY);
    setModal(true);
  }

  function openEdit(index) {
    setEditing(index);
    setForm({ ...rows[index] });
    setModal(true);
  }

  function save(e) {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (editing >= 0) {
      setRows((old) => old.map((r, i) => (i === editing ? form : r)));
    } else {
      setRows((old) => [...old, form]);
    }
    setModal(false);
  }

  function remove(index) {
    if (window.confirm("Delete this record?")) {
      setRows((old) => old.filter((_, i) => i !== index));
    }
  }

  function exportCSV() {
    const keys = ["name", "category", "price", "stock", "status"];
    const csv = [
      keys.join(","),
      ...filtered.map((r) =>
        keys
          .map((k) => `"${String(r[k] ?? "").replaceAll('"', '""')}"`)
          .join(","),
      ),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${module}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="management-page">
      <div className="management-top">
        <Link href="/admin" className="back-link">
          <ArrowLeft size={17} /> Dashboard
        </Link>
        <span className="admin-tag">BANANA FIBRE ADMIN</span>
      </div>
      <div className="management-heading">
        <div>
          <p className="eyebrow">STORE MANAGEMENT</p>
          <h1>{config.title}</h1>
          <p>{config.desc}</p>
        </div>

        {[
          "products",
          "inventory",
          "coupons",
          "notifications",
          "reports",
          "reviews",
          "bill-settings",
        ].includes(module) && (
          <button className="primary-btn" onClick={openAdd}>
            <Plus size={18} />
            Add New
          </button>
        )}
      </div>

      <section className="management-stats">
        <article>
          <span>Total Records</span>
          <strong>{rows.length}</strong>
        </article>
        <article>
          <span>Active / Available</span>
          <strong>
            {
              rows.filter((r) =>
                /active|success|delivered|approved|ready|stock/i.test(
                  r.status || "",
                ),
              ).length
            }
          </strong>
        </article>
        <article>
          <span>Search Results</span>
          <strong>{filtered.length}</strong>
        </article>
      </section>

      <section className="management-panel">
        <div className="management-toolbar">
          <div className="search-box">
            <Search size={18} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search records..."
            />
          </div>
          <button className="secondary-btn" onClick={exportCSV}>
            <Download size={17} /> Export CSV
          </button>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                {config.columns.map((c) => (
                  <th key={c}>{c}</th>
                ))}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => {
                const originalIndex = rows.indexOf(r);
                return (
                  <tr key={`${module}-${originalIndex}`}>
                    <td>{r.name}</td>
                    <td>{r.category}</td>
                    <td>{r.price}</td>
                    <td>{r.stock}</td>
                    <td>
                      <span className="status-pill">{r.status}</span>
                    </td>
                    <td>
                      <div className="row-actions">
                        <button
                          aria-label="Edit"
                          onClick={() => openEdit(originalIndex)}
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          aria-label="Delete"
                          onClick={() => remove(originalIndex)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6" className="empty-row">
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {modal && (
        <div
          className="modal-backdrop"
          onMouseDown={(e) => e.target === e.currentTarget && setModal(false)}
        >
          <form className="management-modal" onSubmit={save}>
            <div className="modal-head">
              <h2>{editing >= 0 ? "Edit Record" : "Add New Record"}</h2>
              <button type="button" onClick={() => setModal(false)}>
                <X />
              </button>
            </div>
            {config.fields.map((field, i) => (
              <label key={field}>
                {config.columns[i]}
                <input
                  value={form[field] ?? ""}
                  onChange={(e) =>
                    setForm((old) => ({ ...old, [field]: e.target.value }))
                  }
                  required={field === "name"}
                />
              </label>
            ))}
            <div className="modal-actions">
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setModal(false)}
              >
                Cancel
              </button>
              <button className="primary-btn" type="submit">
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
