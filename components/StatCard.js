
"use client";

import {
  IndianRupee,
  ShoppingCart,
  Package,
  Users,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

const iconMap = {
  revenue: IndianRupee,
  orders: ShoppingCart,
  products: Package,
  customers: Users,
};

export default function StatCard({
  title,
  value,
  change,
  iconType = "revenue",
  trend = "up",
}) {
  const Icon = iconMap[iconType] || Package;
  const TrendIcon = trend === "down" ? TrendingDown : TrendingUp;

  return (
    <article className="stat-card">
      <div className={`stat-icon ${iconType}`}>
        <Icon size={25} />
      </div>

      <div className="stat-content">
        <p>{title}</p>
        <h2>{value}</h2>

        <div
          className={`stat-change ${
            trend === "down" ? "negative" : "positive"
          }`}
        >
          <TrendIcon size={14} />
          <strong>{change}</strong>
          <span>vs last month</span>
        </div>
      </div>
    </article>
  );
}
