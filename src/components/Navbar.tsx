import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

interface NavItem {
  label: string;
  to: string;
  sectionId?: string;
}

const links: NavItem[] = [
  { label: "Home", to: "/", sectionId: "home" },
  { label: "Services", to: "/services" },
  { label: "Safaris", to: "/#safaris", sectionId: "safaris" },
  { label: "Destinations", to: "/#destinations", sectionId: "destinations" },
  { label: "Experiences", to: "/#experiences", sectionId: "experiences" },
  { label: "Our story", to: "/#story", sectionId: "story" },
];

interface NavbarProps {
  onOpenBooking?: () => void;
}

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (item: NavItem) => {
    setOpen(false);
    if (!item.sectionId) {
      navigate(item.to);
      return;
    }

    if (location.pathname === "/") {
      const target = document.getElementById(item.sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else {
      navigate(item.to);
    }
  };

  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
      <div className="site-header__inner page-shell">
        <Link className="brand" to="/" aria-label="Vespers Safaris Kenya home" onClick={() => setOpen(false)}>
          <img
            src="/logo/vespers-logo-dark.png"
            alt="Vespers Safaris Kenya"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
          <span className="brand__fallback">VESPERS</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => {
            const isActive =
              link.to === "/services"
                ? location.pathname === "/services"
                : link.label === "Home" && location.pathname === "/" && !location.hash;

            return link.sectionId ? (
              <button
                key={link.label}
                type="button"
                className={`desktop-nav__link ${isActive ? "desktop-nav__link--active" : ""}`}
                onClick={() => handleNavClick(link)}
              >
                {link.label}
              </button>
            ) : (
              <Link
                key={link.label}
                to={link.to}
                className={`desktop-nav__link ${isActive ? "desktop-nav__link--active" : ""}`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="header-cta"
          onClick={() => {
            if (onOpenBooking) onOpenBooking();
            else navigate("/#contact");
          }}
        >
          Plan your safari <ArrowUpRight size={15} />
        </button>

        <button
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            aria-label="Mobile navigation"
          >
            {links.map((link) =>
              link.sectionId ? (
                <button
                  key={link.label}
                  type="button"
                  className="mobile-nav__btn"
                  onClick={() => handleNavClick(link)}
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              )
            )}
            <button
              type="button"
              className="mobile-nav__cta"
              onClick={() => {
                setOpen(false);
                if (onOpenBooking) onOpenBooking();
                else navigate("/#contact");
              }}
            >
              Plan your safari <ArrowUpRight size={15} />
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
