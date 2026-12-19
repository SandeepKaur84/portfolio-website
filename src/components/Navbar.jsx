import { useEffect, useRef, useState } from "react";
import CrossIcon from "./CrossIcon";

const navLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "light",
  );
  const [open, setOpen] = useState(false);
  const header = useRef(null);

  // The phone menu closes when you scroll, tap outside it or press Escape.
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onPointerDown = (event) => {
      if (!header.current.contains(event.target)) close();
    };
    const onKeyDown = (event) => event.key === "Escape" && close();
    window.addEventListener("scroll", close, { passive: true });
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", close);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const next = theme === "dark" ? "light" : "dark";

  const switchTheme = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked; the switch still works for this visit.
    }
    setTheme(next);
  };

  return (
    <header className="navbar" ref={header}>
      <div className="navbar-row">
        <a className="brand" href="#top">
          Sandeep Kaur
        </a>
        <nav id="site-nav" className={open ? "nav is-open" : "nav"}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="theme-btn"
          onClick={switchTheme}
          aria-label={`Switch to ${next} mode`}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            {theme === "dark" ? (
              <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10ZM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19" />
            ) : (
              <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
            )}
          </svg>
        </button>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <CrossIcon />
          ) : (
            <svg className="line-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
