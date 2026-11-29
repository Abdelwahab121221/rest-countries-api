"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

function Header() {
  const [mode, setMode] = useState("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem("mode");
    if (savedMode === "dark") {
      setMode("dark");
      document.body.classList.add("dark");
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("mode", mode);
    document.body.classList.toggle("dark", mode === "dark");
    document.body.classList.toggle("light", mode === "light");
  }, [mode, ready]);

  return (
    <header>
      <Link href="/" className="site-title">
        <h1>Where in the world?</h1>
      </Link>
      <button
        type="button"
        onClick={() => {
          setMode(mode === "light" ? "dark" : "light");
        }}
        className="dark"
        aria-pressed={mode === "dark"}
      >
        <i className="fa fa-moon"></i> Dark Mode
      </button>
    </header>
  );
}

export default Header;
