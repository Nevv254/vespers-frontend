import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Check,
  Info,
  MapPin,
  MinusCircle,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import type { SafariPackage } from "../data/siteContent";

interface PackageDetailModalProps {
  pkg: SafariPackage | null;
  onClose: () => void;
  onBookPackage: (packageTitle: string, selectedTierLabel?: string) => void;
}

export function PackageDetailModal({
  pkg,
  onClose,
  onBookPackage,
}: PackageDetailModalProps) {
  const [selectedTierIndex, setSelectedTierIndex] = useState(0);

  useEffect(() => {
    if (!pkg) return;
    const recIdx = pkg.priceTiers.findIndex((t) => t.recommended);
    setSelectedTierIndex(recIdx >= 0 ? recIdx : 0);
  }, [pkg]);

  if (!pkg) return null;

  const activeTier = pkg.priceTiers[selectedTierIndex] || pkg.priceTiers[0];

  return (
    <AnimatePresence>
      {pkg && (
        <div
          className="modal-backdrop"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${pkg.title} itinerary and price breakdown`}
        >
          <motion.div
            className="pkg-modal"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0, 0, 0.2, 1] }}
          >
            <button
              type="button"
              className="modal-close pkg-modal__close"
              onClick={onClose}
              aria-label="Close package details"
            >
              <X size={20} />
            </button>

            <div className="pkg-modal__hero">
              <img src={pkg.image} alt={pkg.imageAlt} />
              <div className="pkg-modal__hero-shade" />
              <div className="pkg-modal__hero-inner">
                <div className="pkg-modal__badges">
                  <span className="spotlight-pill">
                    <MapPin size={12} /> {pkg.region}
                  </span>
                  <span className="spotlight-pill">
                    <Calendar size={12} /> {pkg.duration}
                  </span>
                  {pkg.badge && (
                    <span className="spotlight-price">
                      <Sparkles size={11} style={{ display: "inline", marginRight: 5 }} />
                      {pkg.badge}
                    </span>
                  )}
                </div>
                <h2>{pkg.title}</h2>
                <p className="pkg-modal__basis">
                  <Users size={13} /> {pkg.paxBasis}
                </p>
              </div>
            </div>

            <div className="pkg-modal__body">
              <p className="pkg-modal__desc">{pkg.description}</p>

              {/* Price Breakdown Section */}
              <div className="pkg-modal__section">
                <div className="pkg-modal__section-head">
                  <h3>{pkg.priceBreakdownTitle}</h3>
                  <span>Click an option to pre-select for inquiry</span>
                </div>
                <div className="pkg-tiers-list">
                  {pkg.priceTiers.map((tier, idx) => {
                    const isSelected = idx === selectedTierIndex;
                    return (
                      <button
                        key={tier.label}
                        type="button"
                        className={`pkg-tier-row ${isSelected ? "pkg-tier-row--selected" : ""}`}
                        onClick={() => setSelectedTierIndex(idx)}
                      >
                        <div className="pkg-tier-row__info">
                          <div className="pkg-tier-row__title">
                            <strong>{tier.label}</strong>
                            {tier.recommended && (
                              <span className="service-option-badge">Popular Choice</span>
                            )}
                          </div>
                          {tier.sublabel && <p>{tier.sublabel}</p>}
                        </div>
                        <div className="pkg-tier-row__price">
                          <strong>{tier.price}</strong>
                          {tier.basis && <span>{tier.basis}</span>}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Day-by-day Itinerary */}
              <div className="pkg-modal__section">
                <div className="pkg-modal__section-head">
                  <h3>Itinerary Overview</h3>
                  <span>{pkg.itinerary.length} Stages</span>
                </div>
                <div className="pkg-itinerary">
                  {pkg.itinerary.map((step) => (
                    <div key={`${step.day}-${step.title}`} className="pkg-itinerary__step">
                      <div className="pkg-itinerary__day">{step.day}</div>
                      <div className="pkg-itinerary__content">
                        <div className="pkg-itinerary__title-row">
                          <strong>{step.title}</strong>
                          {step.meta && <span>{step.meta}</span>}
                        </div>
                        <p>{step.summary}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inclusions & Exclusions */}
              <div className="pkg-modal__inc-exc">
                <div className="pkg-modal__col">
                  <h4>Rates Inclusive</h4>
                  <ul>
                    {pkg.inclusions.map((item) => (
                      <li key={item}>
                        <Check size={14} className="pkg-check" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pkg-modal__col">
                  <h4>Excludes</h4>
                  <ul>
                    {pkg.exclusions.map((item) => (
                      <li key={item}>
                        <MinusCircle size={14} className="pkg-minus" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pkg-modal__note">
                <Info size={15} />
                <span>{pkg.bookingNote}</span>
              </div>

              <div className="pkg-modal__footer">
                <div className="pkg-modal__selected-summary">
                  <span>SELECTED RATE OPTION</span>
                  <strong>
                    {activeTier ? `${activeTier.label} — ${activeTier.price}` : pkg.headlinePrice}
                  </strong>
                </div>
                <div className="pkg-modal__cta-group">
                  <button
                    type="button"
                    className="button button--orange"
                    onClick={() =>
                      onBookPackage(
                        pkg.title,
                        activeTier ? `${activeTier.label} (${activeTier.price})` : undefined
                      )
                    }
                  >
                    Book / Customize This Tier <ArrowRight size={15} />
                  </button>
                  <button type="button" className="button button--outline" onClick={onClose}>
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
