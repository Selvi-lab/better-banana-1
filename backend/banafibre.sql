
CREATE DATABASE IF NOT EXISTS banafibre;

USE banafibre;

CREATE TABLE IF NOT EXISTS hero_banner_settings (
    id INT PRIMARY KEY,
    enabled BOOLEAN NOT NULL DEFAULT TRUE,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

INSERT IGNORE INTO hero_banner_settings (id, enabled)
VALUES (1, TRUE);

SELECT * FROM hero_banner_settings;

export type Customer = {
  id: string; name: string; email: string; phone: string; city: string; state: string;
  orders: number; spent: number; joined: string; lastLogin: string;
  status: "Active" | "Blocked"; notes: string[];
  addresses: { label: string; text: string; isDefault?: boolean }[];
  recentOrders: { id: string; date: string; total: number; status: string }[];
};

// Mock data. Replace with your DB call (Prisma / Mongo / Supabase).
export const customers: Customer[] = [
  { id: "c1", name: "Raju", email: "raju@gmail.com", phone: "9840012345", city: "Chennai", state: "Tamil Nadu", orders: 8, spent: 12450, joined: "2026-01-14", lastLogin: "2026-12-03", status: "Active", notes: ["Bulk buyer, call before delivery"], addresses: [{ label: "Home", text: "12, Anna Nagar, Chennai 600040", isDefault: true }], recentOrders: [{ id: "#1042", date: "2026-11-28", total: 1850, status: "Delivered" }, { id: "#1011", date: "2026-10-02", total: 2400, status: "Delivered" }] },
  { id: "c2", name: "Ravi", email: "ravi@gmail.com", phone: "9876543211", city: "Hosur", state: "Tamil Nadu", orders: 8, spent: 3290, joined: "2026-06-21", lastLogin: "2026-11-30", status: "Active", notes: [], addresses: [{ label: "Office", text: "HSR Layout, Bengaluru 560102", isDefault: true }], recentOrders： [{ id: "#1038", date： "2026-11-20", total： 990, status： "Shipped" }] },
  { id: "c3", name: "Vedha", email： "vedha@gmail.com", phone： "9876543212", city： "Krishnagiri", state： "Tamil Nadu", orders： 1, spent： 650, joined： "2026-09-05", lastLogin： "2026-09-05", status： "Blocked", notes： ["Multiple failed COD deliveries"], addresses： [{ label： "Home", text："Banjara Hills, Hyderabad 500034", isDefault： true }], recentOrders： [{ id： "#0977", date： "2026-₀₉-₀₅", total： 65₀, status："Cancelled" }] },
  { id： "c4"، name： "Magi"، email： "Magi@mail.com"، phone： '9751₂₃₄₅₆₇'， city： 'Coimbatore'， state： 'Tamil Nadu'， orders： ₁₅， spent： ₂₈₉₀₀， joined： '₂₀₂₅-₁₁-₀₂'， lastLogin： '₂₀₂₆-₁₂-₀₄'， status： 'Active'， notes： ['VIP, wholesale enquiries']， addresses： [{ label："Shop"， text："RS Puram, Coimbatore 64₁₀₀₂"， isDefault："true"}]， recentOrders ： [{ id ： "#₁₀₅₁"， date ："₂₀₂₆-₁₂-₀₁"， total ： 5₂₀₀， status ："Pending"}] },
];
