import { useState } from "react";

const navLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark",
  );
  const [open, setOpen] = useState(false);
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
    <header className="navbar">
      <div className="wrap navbar-row">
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
          <span className="theme-orb" aria-hidden="true" />
        </button>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
