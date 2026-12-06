
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Package, Users, ShoppingCart, Warehouse, Ticket,
  FileText, CreditCard, Star, BarChart3, Bell,
  Search, Plus, Eye, Pencil, Trash2, ArrowLeft,
  Download
} from "lucide-react";
import "./management.css";

const modules = {
  products: {
    title: "Product Management",
    description: "Manage your banana fibre products and product catalogue.",
    icon: Package,
    stats: [
      ["Total Products", "124"],
      ["Active Products", "108"],
      ["Low Stock", "12"],
      ["Out of Stock", "4"],
    ],
    columns: ["Product Name", "Category", "Price", "Stock", "Status"],
    rows: [
      ["Banana Fibre Tote Bag", "Bags", "₹1,299", "45", "Active"],
      ["Handwoven Storage Basket", "Home Decor", "₹899", "30", "Active"],
      ["Natural Fibre Sling Bag", "Bags", "₹999", "8", "Active"],
      ["Woven Table Mat Set", "Home Decor", "₹699", "0", "Inactive"],
    ],
    addLabel: "Add Product",
    fields: ["Product Name", "Category", "Price", "Stock"],
  },

  customers: {
    title: "Customer Management",
    description: "Manage customer profiles, accounts and activities.",
    icon: Users,
    stats: [
      ["Total Customers", "6,780"],
      ["Active Customers", "5,920"],
      ["New Customers", "245"],
      ["VIP Customers", "86"],
    ],
    columns: ["Customer Name", "Email", "Phone", "Orders", "Status"],
    rows: [
      ["Raju Ravi", "raju@gmail.com", "9876543210", "12", "Active"],
      ["Ravi Ravi", "ravi@gmail.com", "9876543211", "8", "Active"],
      ["Vedha", "vedha@gmail.com", "9876543212", "5", "Active"],
      ["Magi", "magi@gmail.com", "9876543213", "2", "Inactive"],
    ],
    addLabel: "Add Customer",
    fields: ["Customer Name", "Email", "Phone", "Orders"],
  },

  orders: {
    title: "Order Management",
    description: "Track, manage and update customer orders.",
    icon: ShoppingCart,
    stats: [
      ["Total Orders", "842"],
      ["Pending Orders", "48"],
      ["Processing Orders", "36"],
      ["Delivered Orders", "710"],
    ],
    columns: ["Order ID", "Customer", "Date", "Amount", "Status"],
    rows: [
      ["#BF1008", "Raju", "05 Dec 2026", "₹1,299", "Delivered"],
      ["#BF1007", "Ravi", "04 Dec 2026", "₹899", "Processing"],
      ["#BF1006", "Vedha", "03 Dec 2026", "₹1,499", "Shipped"],
      ["#BF1005", "Selvi", "02 Dec 2026", "₹699", "Pending"],
    ],
    addLabel: "Create Order",
    fields: ["Order ID", "Customer", "Date", "Amount"],
  },

  inventory: {
    title: "Inventory Management",
    description: "Monitor product stock and stock movements.",
    icon: Warehouse,
    stats: [
      ["Total Stock Items", "124"],
      ["Available Stock", "108"],
      ["Low Stock", "12"],
      ["Out of Stock", "4"],
    ],
    columns: ["Product", "SKU", "Available Stock", "Minimum Stock", "Status"],
    rows: [
      ["Tote Bag", "BF001", "45", "10", "Available"],
      ["Storage Basket", "BF002", "30", "10", "Available"],
      ["Sling Bag", "BF003", "8", "15", "Low Stock"],
      ["Table Mat", "BF004", "0", "10", "Out of Stock"],
    ],
    addLabel: "Add Stock",
    fields: ["Product", "SKU", "Available Stock", "Minimum Stock"],
  },

  coupons: {
    title: "Coupons & Offers",
    description: "Create and manage promotional discounts.",
    icon: Ticket,
    stats: [
      ["Total Coupons", "25"],
      ["Active Coupons", "12"],
      ["Expired Coupons", "8"],
      ["Total Redemptions", "540"],
    ],
    columns: ["Coupon Code", "Discount", "Type", "Expiry Date", "Status"],
    rows: [
      ["NATURE10", "10%", "Percentage", "31 Dec 2026", "Active"],
      ["WELCOME100", "₹100", "Fixed", "20 Dec 2026", "Active"],
      ["FESTIVE20", "20%", "Percentage", "01 Nov 2026", "Expired"],
    ],
    addLabel: "Create Coupon",
    fields: ["Coupon Code", "Discount", "Type", "Expiry Date"],
  },

  "bill-settings": {
    title: "Bill Settings",
    description: "Configure invoice, tax and payment information.",
    icon: FileText,
    stats: [
      ["Invoice Settings", "Configured"],
      ["GST Settings", "Configured"],
      ["Payment Details", "Configured"],
      ["Invoice Prefix", "BF"],
    ],
    columns: ["Setting", "Description", "Status", "Action"],
    rows: [
      ["Invoice Settings", "Store details and invoice format", "Active", "Manage"],
      ["Tax & GST Settings", "GST and tax configuration", "Active", "Manage"],
      ["Payment Details", "Bank and UPI information", "Active", "Manage"],
    ],
    addLabel: "Manage Settings",
    fields: ["Setting Name", "Description"],
  },

  payments: {
    title: "Payment Management",
    description: "Monitor transactions, payment methods and refunds.",
    icon: CreditCard,
    stats: [
      ["Total Transactions", "842"],
      ["Successful Payments", "790"],
      ["Pending Payments", "32"],
      ["Failed Payments", "20"],
    ],
    columns: ["Transaction ID", "Customer", "Method", "Amount", "Status"],
    rows: [
      ["TXN1001", "Raju", "UPI", "₹1,299", "Success"],
      ["TXN1002", "Ravi", "Card", "₹899", "Success"],
      ["TXN1003", "Vedha", "UPI", "₹1,499", "Pending"],
      ["TXN1004", "Magi", "COD", "₹699", "Failed"],
    ],
    addLabel: "Add Transaction",
    fields: ["Transaction ID", "Customer", "Method", "Amount"],
  },

  reviews: {
    title: "Reviews & Ratings",
    description: "Manage customer feedback and product reviews.",
    icon: Star,
    stats: [
      ["Total Reviews", "520"],
      ["Average Rating", "4.5 / 5"],
      ["Pending Reviews", "25"],
      ["Reported Reviews", "3"],
    ],
    columns: ["Customer", "Product", "Rating", "Review", "Status"],
    rows: [
      ["Raju", "Tote Bag", "★★★★★", "Excellent quality", "Published"],
      ["Ravi", "Basket", "★★★★☆", "Beautiful product", "Published"],
      ["Vedha", "Sling Bag", "★★★☆☆", "Good product", "Pending"],
    ],
    addLabel: "Add Review",
    fields: ["Customer", "Product", "Rating", "Review"],
  },

  reports: {
    title: "Reports & Analytics",
    description: "Review store performance and business reports.",
    icon: BarChart3,
    stats: [
      ["Total Revenue", "₹1,24,850"],
      ["Total Orders", "842"],
      ["Total Customers", "6,780"],
      ["Products Sold", "3,610"],
    ],
    columns: ["Report Name", "Category", "Generated Date", "Status", "Action"],
    rows: [
      ["Monthly Sales", "Sales", "05 Dec 2026", "Ready", "View"],
      ["Revenue Report", "Revenue", "05 Dec 2026", "Ready", "View"],
      ["Customer Report", "Customers", "04 Dec 2026", "Ready", "View"],
      ["Inventory Report", "Inventory", "03 Dec 2026", "Ready", "View"],
    ],
    addLabel: "Generate Report",
    fields: ["Report Name", "Category"],
  },

  notifications: {
    title: "Notification Management",
    description: "Manage order, payment and promotional notifications.",
    icon: Bell,
    stats: [
      ["Total Notifications", "250"],
      ["Order Notifications", "120"],
      ["Payment Notifications", "80"],
      ["Unread Notifications", "12"],
    ],
    columns: ["Title", "Type", "Date", "Description", "Status"],
    rows: [
      ["New Order", "Order", "05 Dec 2026", "New order received", "Unread"],
      ["Payment Success", "Payment", "05 Dec 2026", "Payment completed", "Read"],
      ["Low Stock Alert", "Stock", "04 Dec 2026", "Stock running low", "Unread"],
    ],
    addLabel: "Create Notification",
    fields: ["Title", "Type", "Description"],
  },
};

export default function ManagementPage({ module }) {
  const config = modules[module];

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [rows, setRows] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({});
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    if (!config) return;

    const saved = localStorage.getItem(`banafibre_${module}_data`);

    if (saved) {
      try {
        setRows(JSON.parse(saved));
      } catch {
        setRows(config.rows);
      }
    } else {
      setRows(config.rows);
    }
  }, [module]);

  useEffect(() => {
    if (config && rows.length) {
      localStorage.setItem(
        `banafibre_${module}_data`,
        JSON.stringify(rows)
      );
    }
  }, [rows, module]);

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const matchesSearch = row.join(" ").toLowerCase()
        .includes(search.toLowerCase());

      const status = row[row.length - 1]?.toLowerCase();
      const matchesFilter =
        filter === "All" || status === filter.toLowerCase();

      return matchesSearch && matchesFilter;
    });
  }, [rows, search, filter]);

  if (!config) {
    return <div className="mg-empty">Management page not found.</div>;
  }

  const Icon = config.icon;

  const openAdd = () => {
    setEditIndex(null);
    setFormData({});
    setShowForm(true);
  };

  const openEdit = (row, index) => {
    const data = {};
    config.fields.forEach((field, i) => {
      data[field] = row[i] || "";
    });
    setFormData(data);
    setEditIndex(index);
    setShowForm(true);
  };

  const saveRow = (e) => {
    e.preventDefault();

    const newRow = config.fields.map(
      (field) => formData[field] || "-"
    );

    while (newRow.length < config.columns.length) {
      newRow.push("Active");
    }

    const updated = [...rows];

    if (editIndex !== null) {
      updated[editIndex] = newRow;
    } else {
      updated.unshift(newRow);
    }

    setRows(updated);
    localStorage.setItem(`banafibre_${module}_data`, JSON.stringify(updated));
    setShowForm(false);
    setFormData({});
    setEditIndex(null);
  };

  const deleteRow = (index) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    const updated = rows.filter((_, i) => i !== index);
    setRows(updated);
    localStorage.setItem(`banafibre_${module}_data`, JSON.stringify(updated));
  };

  const exportCSV = () => {
    const csv = [
      config.columns,
      ...filteredRows
    ].map((row) =>
      row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
    ).join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${module}-report.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mg-page">

      <div className="mg-heading">
        <div>
          <Link href="/admin" className="mg-back">
            <ArrowLeft size={15} /> Admin Dashboard
          </Link>

          <h1><Icon size={26} /> {config.title}</h1>
          <p>{config.description}</p>
        </div>

        <button className="mg-primary" onClick={openAdd}>
          <Plus size={17} /> {config.addLabel}
        </button>
      </div>

      <section className="mg-stats">
        {config.stats.map((stat, i) => (
          <article className="mg-stat" key={stat[0]}>
            <span>{stat[0]}</span>
            <strong>{stat[1]}</strong>
            <small>Store overview</small>
          </article>
        ))}
      </section>

      <section className="mg-panel">

        <div className="mg-panel-heading">
          <div>
            <h2>{config.title} List</h2>
            <p>View and manage your records.</p>
          </div>

          <button className="mg-export" onClick={exportCSV}>
            <Download size={15} /> Export CSV
          </button>
        </div>

        <div className="mg-toolbar">
          <div className="mg-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${config.title.toLowerCase()}...`}
            />
          </div>

          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="All">All Records</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Pending">Pending</option>
            <option value="Delivered">Delivered</option>
            <option value="Success">Success</option>
            <option value="Published">Published</option>
            <option value="Unread">Unread</option>
          </select>
        </div>

        <div className="mg-table-wrap">
          <table className="mg-table">
            <thead>
              <tr>
                {config.columns.map((col) => <th key={col}>{col}</th>)}
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredRows.map((row) => {
                const originalIndex = rows.indexOf(row);

                return (
                  <tr key={`${module}-${originalIndex}`}>
                    {config.columns.map((col, i) => (
                      <td key={col}>
                        {i === config.columns.length - 1 ? (
                          <span className={`mg-status ${String(row[i]).toLowerCase().replace(/\s+/g, "-")}`}>
                            {row[i]}
                          </span>
                        ) : row[i]}
                      </td>
                    ))}

                    <td>
                      <div className="mg-actions">
                        <button title="View" onClick={() => alert(row.join("\n"))}>
                          <Eye size={15} />
                        </button>
                        <button title="Edit" onClick={() => openEdit(row, originalIndex)}>
                          <Pencil size={15} />
                        </button>
                        <button title="Delete" onClick={() => deleteRow(originalIndex)}>
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredRows.length === 0 && (
            <div className="mg-empty">
              <Package size={30} />
              <h3>No records found</h3>
              <p>Try another search or add a new record.</p>
            </div>
          )}
        </div>

        <div className="mg-table-footer">
          Showing {filteredRows.length} of {rows.length} records
        </div>
      </section>

      {showForm && (
        <div className="mg-overlay">
          <form className="mg-modal" onSubmit={saveRow}>
            <div className="mg-modal-title">
              <div>
                <h2>{editIndex !== null ? "Edit Record" : config.addLabel}</h2>
                <p>Enter the details below.</p>
              </div>
              <button type="button" onClick={() => setShowForm(false)}>✕</button>
            </div>

            <div className="mg-form-grid">
              {config.fields.map((field) => (
                <div className="mg-field" key={field}>
                  <label>{field}</label>
                  <input
                    required
                    value={formData[field] || ""}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        [field]: e.target.value
                      }))
                    }
                    placeholder={`Enter ${field.toLowerCase()}`}
                  />
                </div>
              ))}
            </div>

            <div className="mg-modal-actions">
              <button
                type="button"
                className="mg-cancel"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
              <button type="submit" className="mg-primary">
                Save Record
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
