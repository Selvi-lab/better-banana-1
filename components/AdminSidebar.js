
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
  X,
  Leaf,
} from "lucide-react";

import { adminMenu } from "../app/admin/admin-menu";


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
  Categories: Boxes,
  "Category Management": Boxes,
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
};

export default function AdminSidebar({ open = false, onClose }) {
  const pathname = usePathname();

  const menuItems = [
    { title: "Dashboard", href: "/admin" },
    ...adminMenu.filter((item) => item.title !== "Dashboard"),
  ];

  return (
    <>
      {open && (
        <button
          className="sidebar-overlay"
          onClick={onClose}
          aria-label="Close sidebar"
        />
      )}

      <aside className={`admin-sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="sidebar-logo">
            <Leaf size={25} />
          </div>

          <h2>BANANA FIBRE</h2>
          <p>Nature Weaves Better</p>

          <button
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <p className="sidebar-label">MAIN MENU</p>

          {menuItems.map((item) => {
            const Icon = iconMap[item.title] || LayoutDashboard;

            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname === item.href ||
                  pathname.startsWith(item.href + "/");

            return (
              <Link
                href={item.href}
                key={item.href}
                onClick={onClose}
                className={`sidebar-link ${isActive ? "active" : ""}`}
              >
                <Icon size={19} />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <Leaf size={15} />
          <span>Nature in Every Thread</span>
        </div>
      </aside>
    </>
  );
}
