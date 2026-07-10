import React from "react";
import { Link, NavLink } from "react-router-dom";
import { Moon, Search, ShoppingBag, Sun, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const navClass = ({ isActive }) =>
    `text-sm font-medium ${isActive ? "text-accent" : "text-ink/75 dark:text-white/75"}`;

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-silk/90 backdrop-blur dark:border-white/10 dark:bg-[#121212]/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-black tracking-normal">FashionAI</Link>
        <nav className="hidden items-center gap-5 md:flex">
          <NavLink className={navClass} to="/shop">Shop</NavLink>
          <NavLink className={navClass} to="/ai-studio">AI Studio</NavLink>
          <NavLink className={navClass} to="/outfits">Outfits</NavLink>
          <NavLink className={navClass} to="/bot">FashionBot</NavLink>
          <NavLink className={navClass} to="/dashboard">Dashboard</NavLink>
          {user?.role === "admin" && <NavLink className={navClass} to="/admin">Admin</NavLink>}
        </nav>
        <div className="flex items-center gap-2">
          <button title="Toggle dark mode" className="rounded border border-black/10 p-2 dark:border-white/10" onClick={() => setDark(!dark)}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link title="Search" className="rounded border border-black/10 p-2 dark:border-white/10" to="/shop"><Search size={18} /></Link>
          <Link title="Cart" className="rounded border border-black/10 p-2 dark:border-white/10" to="/checkout"><ShoppingBag size={18} /></Link>
          {user ? (
            <button className="rounded bg-ink px-3 py-2 text-sm text-white dark:bg-white dark:text-ink" onClick={logout}>Logout</button>
          ) : (
            <Link title="Login" className="rounded bg-accent px-3 py-2 text-sm text-white" to="/login"><UserRound size={18} /></Link>
          )}
        </div>
      </div>
    </header>
  );
}
