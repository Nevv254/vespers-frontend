import { Link } from "react-router-dom";
import { ArrowUpRight, Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="footer">
      <div className="page-shell">
        <div className="footer__top">
          <div className="footer__brand">
            <Link className="footer__logo-link" to="/" aria-label="Vespers Safaris Kenya home">
              <img
                src="/logo/vespers-logo-dark.png"
                alt="Vespers Safaris Kenya"
                className="footer__logo"
              />
            </Link>
            <p>
              Thoughtfully crafted journeys.<br />
              Unforgettable African moments.
            </p>
            <p className="footer__address">
              <MapPin size={13} /> Mawa Court, Chambers Rd, Nairobi
            </p>
          </div>
          <div className="footer__column">
            <p className="footer__label">EXPLORE</p>
            <Link to="/services">Our services</Link>
            <Link to="/#safaris">Our safaris</Link>
            <Link to="/#most-requested">Most requested</Link>
            <Link to="/#destinations">Destinations</Link>
            <Link to="/#story">Our story</Link>
          </div>
          <div className="footer__column">
            <p className="footer__label">GET IN TOUCH</p>
            <a href="mailto:hello@vespers.co.ke">
              <Mail size={14} /> hello@vespers.co.ke
            </a>
            <a href="tel:+254723851297">
              <Phone size={14} /> +254 723 851 297
            </a>
          </div>
          <div className="footer__column">
            <p className="footer__label">FOLLOW THE JOURNEY</p>
            <a href="#" aria-label="Instagram">
              <Instagram size={16} /> Instagram <ArrowUpRight size={13} />
            </a>
            <a href="#" aria-label="Facebook">
              <Facebook size={16} /> Facebook <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Vespers Safaris Kenya. All rights reserved.</span>
          <span>MADE FOR THE LOVE OF AFRICA.</span>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
