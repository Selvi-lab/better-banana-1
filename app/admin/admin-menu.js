export const adminMenu = [
  { title: "Dashboard", 
    href: "/admin", 
    icon: "LayoutDashboard" 
  },
  { title: "Products", 
    href: "/admin/products", 
    icon: "Package" 
  },
  { title: "Orders", 
    href: "/admin/orders", 
    icon: "ShoppingBag" 
  },
  { title: "Customers", 
    href: "/admin/customers", 
    icon: "Users" 
  },
  { title: "Inventory", 
    href: "/admin/inventory", 
    icon: "Boxes" 
  },
  { title: "Coupons & Offers", 
    href: "/admin/coupons", 
    icon: "TicketPercent" 
  },
  { title: "Bill Settings", 
    href: "/admin/bill-settings", 
    icon: "Receipt" 
  },
  { title: "Payments", 
    href: "/admin/payments", 
    icon: "CreditCard" 
  },
  { title: "Reviews", 
    href: "/admin/reviews", 
    icon: "Star" 
  },
  { title: "Reports", 
    href: "/admin/reports", 
    icon: "ChartNoAxesCombined" 
  },
  { title: "Notifications", 
    href: "/admin/notification", 
    icon: "Bell" 
  },
  { title: "Hero Banner", 
    href: "/admin/hero-banner", 
    icon: "Image" 
  },
];



// Convert text into URL-friendly slug
export function slugify(text = "") {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
