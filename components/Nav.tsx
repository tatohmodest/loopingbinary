"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import BrandMark from "@/components/BrandMark";

const LINKS = [
  { href: "/work/lbm", label: "LBM", isNew: true },
  { href: "/work/lbpay", label: "LBPay" },
  { href: "/work", label: "Projects" },
  { href: "/products", label: "Products" },
  { href: "/solutions", label: "Solutions" },
  { href: "/training", label: "Training" },
  { href: "/about", label: "About" },
] as { href: string; label: string; isNew?: boolean }[];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <header className="top is-solid">
        <Link href="/" className="top-mark" aria-label="Looping Binary home" onClick={close}>
          <BrandMark variant="infinity" />
          <span className="top-word">
            Looping <em>Binary</em>
          </span>
        </Link>

        <nav className="top-links" aria-label="Primary">
          {LINKS.map((item) => (
            <Link key={item.href} href={item.href} onClick={close}>
              {item.label}
              {item.isNew && <span className="top-new">New</span>}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="top-cta" onClick={close}>
          Start a project
        </Link>

        <button
          className="top-menu"
          aria-expanded={open}
          aria-controls="overlay"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </header>

      <div className={`overlay${open ? " is-open" : ""}`} id="overlay" aria-hidden={!open}>
        <nav>
          <ul>
            {LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={close}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/insights" onClick={close}>
                Insights
              </Link>
            </li>
            <li>
              <Link href="/contact" onClick={close}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
