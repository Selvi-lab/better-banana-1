
"use client";

import { useState } from "react";
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
} from "lucide-react";

export default function AdminHeader({
  onMenuClick,
  adminName = "BANANA",
  role = "Super Admin",
}) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <header className="admin-topbar">
      <div className="header-left">
        <button
          className="header-menu-btn"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

        <div className="header-search">
          <Search size={18} />
          <input
            type="search"
            placeholder="Search orders, customers..."
            aria-label="Search"
          />
        </div>
      </div>

      <div className="header-right">
        <div className="header-dropdown-wrapper">
          <button
            className="header-icon-btn notification-btn"
            onClick={() => {
              setNotificationsOpen(!notificationsOpen);
              setProfileOpen(false);
            }}
            aria-label="Notifications"
          >
            <Bell size={20} />
            <span className="notification-count">3</span>
          </button>

          {notificationsOpen && (
            <div className="header-dropdown">
              <h3>Notifications</h3>

              <div className="notification-item">
                <strong>New Order Received</strong>
                <p>A new customer order has been placed.</p>
              </div>

              <div className="notification-item">
                <strong>Low Stock Alert</strong>
                <p>Some products need restocking.</p>
              </div>

              <div className="notification-item">
                <strong>New Customer</strong>
                <p>A new customer registered.</p>
              </div>
            </div>
          )}
        </div>

        <div className="header-dropdown-wrapper">
          <button
            className="profile-button"
            onClick={() => {
              setProfileOpen(!profileOpen);
              setNotificationsOpen(false);
            }}
          >
            <span className="profile-avatar">
              {adminName.charAt(0).toUpperCase()}
            </span>

            <span className="profile-details">
              <strong>{adminName}</strong>
              <small>{role}</small>
            </span>

            <ChevronDown size={16} />
          </button>

          {profileOpen && (
            <div className="header-dropdown profile-dropdown">
              <h3>{adminName}</h3>

              <button type="button">
                <User size={17} />
                My Profile
              </button>

              <button type="button">
                <Settings size={17} />
                Account Settings
              </button>

              <button type="button">
                <LogOut size={17} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
