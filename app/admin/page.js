"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Boxes,
  TicketPercent,
  Receipt,
  CreditCard,
  Star,
  ChartNoAxesCombined,
  Bell,
  Image as ImageIcon,
  ArrowUpRight,
  Truck,
  AlertTriangle,
  Icon,
} from "lucide-react";

import { adminMenu } from "./admin-menu";

import AdminSidebar from "../../components/AdminSidebar";
import AdminHeader from "../../components/AdminHeader";
import StatCard from "../../components/StatCard";
import DashboardChart from "../../components/DashboardChart";

import "./admin.css";
import "../../components/components.css";

// ======================================
// MANAGEMENT ICONS
// ======================================

const iconMap = {
  Dashboard: LayoutDashboard,
  Products: Package,
  "Product Management": Package,
  Orders: ShoppingBag,
  "Order Management": ShoppingBag,
  Customers: Users,
  "Customer Management": Users,
  Inventory: Boxes,
  "Inventory Management": Boxes,
  "Coupons & Offers": TicketPercent,
  "Coupon & Offers": TicketPercent,
  "Bill Settings": Receipt,
  Payments: CreditCard,
  "Payment Management": CreditCard,
  Reviews: Star,
  "Reviews & Ratings": Star,
  Reports: ChartNoAxesCombined,
  "Reports & Analytics": ChartNoAxesCombined,
  Notifications: Bell,
  "Notification Management": Bell,
  "Hero Banner": ImageIcon,
  "Category Management": Boxes,
};

// ======================================
// SAMPLE CHART DATA
// ======================================

const revenueData = [
  { label: "Jan", value: 25 },
  { label: "Feb", value: 35 },
  { label: "Mar", value: 42 },
  { label: "Apr", value: 50 },
  { label: "May", value: 58 },
  { label: "Jun", value: 65 },
  { label: "Jul", value: 72 },
  { label: "Aug", value: 80 },
  { label: "Sep", value: 88 },
  { label: "Oct", value: 95 },
  { label: "Nov", value: 105 },
  { label: "Dec", value: 115 },
];

const salesData = [
  { label: "Jun", value: 32 },
  { label: "Jul", value: 45 },
  { label: "Aug", value: 52 },
  { label: "Sep", value: 60 },
  { label: "Oct", value: 68 },
  { label: "Nov", value: 76 },
];

// ======================================
// MAIN ADMIN DASHBOARD
// ======================================

export default function AdminDashboard() {
  const [bannerEnabled, setBannerEnabled] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Load Hero Banner setting
  useEffect(() => {
    const saved = localStorage.getItem("banafibre_hero_enabled");

    if (saved !== null) {
      setBannerEnabled(saved === "true");
    }
  }, []);

  // Hero Banner ON/OFF
  function toggleBanner() {
    const next = !bannerEnabled;

    setBannerEnabled(next);

    localStorage.setItem("banafibre_hero_enabled", String(next));
  }

  // Remove Dashboard from management cards
  const links = adminMenu.filter((item) => item.title !== "Dashboard");

  return (
    <div className="admin-layout">
      {/* =================================
          SIDEBAR
      ================================= */}

      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* =================================
          MAIN CONTENT
      ================================= */}

      <main className="admin-main">
        {/* HEADER */}

        <AdminHeader
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          adminName="Dashboard"
          role="Super Admin"
        />

        <div className="admin-content">
          {/* =================================
              PAGE TITLE
          ================================= */}

          <header className="admin-header">
            <div>
              <p className="admin-kicker">BANANA FIBRE STORE</p>

              <h1>Dashboard</h1>

              <p>
                Welcome back! Here's what's happening with your store today.
              </p>
            </div>

            <span className="admin-profile">Super BANANA</span>
          </header>

          {/* =================================
              SUMMARY CARDS
          ================================= */}

          <section className="dashboard-stats-grid">
            <StatCard
              title="Total Revenue"
              value="₹1,24,850"
              change="12.5%"
              iconType="revenue"
              trend="up"
            />

            <StatCard
              title="Total Orders"
              value="842"
              change="8.3%"
              iconType="orders"
              trend="up"
            />

            <StatCard
              title="Total Products"
              value="124"
              change="5.1%"
              iconType="products"
              trend="up"
            />

            <StatCard
              title="Total Customers"
              value="6,780"
              change="10.2%"
              iconType="customers"
              trend="up"
            />
          </section>

          {/* =================================
              ORDER STATUS CARDS
          ================================= */}

          <section className="admin-summary">
            <article className="status-summary pending-summary">
              <ShoppingBag size={25} />
              <span>Pending Orders</span>
              <strong>48</strong>
              <small>Orders waiting for confirmation</small>
              <Link href="/admin/orders">View Orders →</Link>
            </article>

            <article className="status-summary delivered-summary">
              <Truck size={25} />
              <span>Delivered Orders</span>
              <strong>710</strong>
              <small>Successfully delivered orders</small>
              <Link href="/admin/orders">View Orders →</Link>
            </article>

            <article className="status-summary stock-summary">
              <AlertTriangle size={25} />
              <span>Low Stock Products</span>
              <strong>12</strong>
              <small>Products need restocking</small>
              <Link href="/admin/inventory">View Inventory →</Link>
            </article>

            <a
              className="status-summary stock-summary"
              href="/"
              target="_blank"
            >
              <div>
                <b>BANANA FIBRE</b>
                <span>
                  Banana Fibre Products
                  <br />
                  for a Sustainable Future
                </span>
                <strong>View Store →</strong>
              </div>
              <img
                src="/products/handbag-new.jpg"
                alt="Handcrafted banana fibre bag"
              />
            </a>
          </section>

          {/* =================================
              CHARTS
          ================================= */}

          <section className="dashboard-charts-grid">
            <DashboardChart
              title="Sales Analytics"
              data={salesData}
              type="line"
              unit="k"
            />

            <DashboardChart
              title="Monthly Revenue"
              data={revenueData}
              type="bar"
              unit="k"
            />
          </section>

          {/* =================================
              MANAGEMENT SECTION
          ================================= */}

          <section className="admin-section">
            <div className="admin-section-title">
              <div>
                <p className="admin-kicker">STORE CONTROL CENTER</p>

                <h2>Management</h2>

                <p>Choose a section to manage your store.</p>
              </div>
            </div>

            <div className="admin-link-grid">
              {links.map((item) => {
                const Icon = iconMap[item.title] || LayoutDashboard;

                return (
                  <Link
                    className="admin-link-card"
                    href={item.href}
                    key={item.href}
                  >
                    <span className="admin-card-icon">
                      <Icon size={21} />
                    </span>

                    <span>
                      <strong>{item.title}</strong>
                      <small>Open management dashboard</small>
                    </span>

                    <ArrowUpRight size={18} className="admin-arrow" />
                  </Link>
                );
              })}
            </div>
          </section>

          {/* =================================
              HERO BANNER CONTROL
          ================================= */}

          <section className="hero-setting-card">
            <div>
              <p className="admin-kicker">HOMEPAGE CONTROL</p>

              <h2>Hero Banner Visibility</h2>

              <p>Turn the storefront homepage hero banner ON or OFF.</p>

              <small className="banner-status">
                Current Status:{" "}
                <strong>{bannerEnabled ? "Enabled" : "Disabled"}</strong>
              </small>
            </div>

            <button
              className={bannerEnabled ? "toggle-btn enabled" : "toggle-btn"}
              onClick={toggleBanner}
            >
              {bannerEnabled ? "ON" : "OFF"}
            </button>
          </section>

          {/* =================================
                    RECENT ORDERS
            ================================= */}

          <section className="admin-section">
            <div className="admin-section-title">
              <div>
                <h2>Recent Orders</h2>
                <p>Latest customer orders.</p>
              </div>

              <Link href="/admin/orders">View All →</Link>
            </div>

            <div className="dashboard-table-card">
              <div className="dashboard-table-scroll">
                <table className="recent-orders-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td className="order-id">#BF1008</td>
                      <td>Raju</td>
                      <td className="order-amount">₹1,299</td>
                      <td>
                        <span className="order-status delivered">
                          Delivered
                        </span>
                      </td>
                      <td>Dec 05, 2026</td>
                    </tr>

                    <tr>
                      <td className="order-id">#BF1009</td>
                      <td>Selvi</td>
                      <td className="order-amount">₹2,499</td>
                      <td>
                        <span className="order-status pending">Pending</span>
                      </td>
                      <td>Dec 04, 2026</td>
                    </tr>

                    <tr>
                      <td className="order-id">#BF1010</td>
                      <td>Durai</td>
                      <td className="order-amount">₹899</td>
                      <td>
                        <span className="order-status processing">
                          Processing
                        </span>
                      </td>
                      <td>Dec 04, 2026</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
