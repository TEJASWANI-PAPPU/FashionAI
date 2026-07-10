import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      if (mode === "login") await login(form.email, form.password);
      else await register(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Authentication failed");
    }
  };

  return (
    <main className="mx-auto grid max-w-5xl gap-8 px-4 py-12 md:grid-cols-2">
      <section>
        <h1 className="text-4xl font-black">Your intelligent wardrobe starts here.</h1>
        <p className="mt-4 text-black/65 dark:text-white/70">Create a profile to save color analysis, wishlist, orders, and personalized outfit recommendations.</p>
      </section>
      <form onSubmit={submit} className="rounded-lg border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
        <div className="mb-5 flex rounded border border-black/10 p-1 dark:border-white/10">
          <button type="button" className={`flex-1 rounded py-2 ${mode === "login" ? "bg-ink text-white dark:bg-white dark:text-ink" : ""}`} onClick={() => setMode("login")}>Login</button>
          <button type="button" className={`flex-1 rounded py-2 ${mode === "register" ? "bg-ink text-white dark:bg-white dark:text-ink" : ""}`} onClick={() => setMode("register")}>Register</button>
        </div>
        {mode === "register" && <input className="mb-3 w-full rounded border p-3 text-ink" placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />}
        <input className="mb-3 w-full rounded border p-3 text-ink" placeholder="Email" type="email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="mb-3 w-full rounded border p-3 text-ink" placeholder="Password" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {error && <p className="mb-3 text-sm text-accent">{error}</p>}
        <button className="w-full rounded bg-accent py-3 font-bold text-white">{mode === "login" ? "Login" : "Create Account"}</button>
      </form>
    </main>
  );
}
