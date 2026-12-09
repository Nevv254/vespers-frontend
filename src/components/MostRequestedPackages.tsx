import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Calendar, ChevronDown, ChevronUp, MapPin, Receipt, Sparkles } from "lucide-react";
import {
  packageCategories,
  safariPackages,
  type PackageCategory,
  type SafariPackage,
} from "../data/siteContent";

interface MostRequestedPackagesProps {
  onSelectPackage: (pkg: SafariPackage) => void;
}

const featuredIds = new Set(["mara-uncovered", "beneath-kilimanjaro", "great-rift-escape"]);

export function MostRequestedPackages({ onSelectPackage }: MostRequestedPackagesProps) {
  const [activeCat, setActiveCat] = useState<PackageCategory>("All");
  const [showAll, setShowAll] = useState(false);

  const curatedPackages = useMemo(
    () => safariPackages.filter((pkg) => !featuredIds.has(pkg.id)),
    []
  );

  const filteredPackages = useMemo(() => {
    if (activeCat === "All") return curatedPackages;
    return curatedPackages.filter((pkg) => pkg.category === activeCat);
  }, [activeCat, curatedPackages]);

  const visiblePackages =
    activeCat === "All" && !showAll ? filteredPackages.slice(0, 6) : filteredPackages;

  return (
    <div className="requested-wrap" id="most-requested">
      <div className="requested-header">
        <div>
          <p className="eyebrow eyebrow--orange">MOST REQUESTED PACKAGES</p>
          <h3 className="requested-title">
            Quoted itineraries with <em>transparent breakdowns.</em>
          </h3>
          <p className="requested-subtitle">
            Explore real trips guests most frequently request—click any package to inspect day-by-day schedules, lodge tiers, and Safari Van vs 4x4 pricing.
          </p>
        </div>

        <div className="requested-tabs" role="tablist" aria-label="Package categories">
          {packageCategories.map((cat) => {
            const isActive = activeCat === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`requested-tab ${isActive ? "requested-tab--active" : ""}`}
                onClick={() => setActiveCat(cat)}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="requested-grid">
        <AnimatePresence mode="popLayout">
          {visiblePackages.map((pkg, index) => (
            <motion.article
              layout
              key={pkg.id}
              className="requested-card"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              onClick={() => onSelectPackage(pkg)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectPackage(pkg);
                }
              }}
            >
              <div className="requested-card__media">
                <img src={pkg.image} alt={pkg.imageAlt} />
                <div className="requested-card__overlay" />
                {pkg.badge && (
                  <span className="requested-card__badge">
                    <Sparkles size={11} /> {pkg.badge}
                  </span>
                )}
                <span className="requested-card__price">{pkg.headlinePrice}</span>
              </div>

              <div className="requested-card__body">
                <div className="requested-card__meta">
                  <span>
                    <MapPin size={11} /> {pkg.region}
                  </span>
                  <span>
                    <Calendar size={11} /> {pkg.duration}
                  </span>
                </div>
                <h4>{pkg.title}</h4>
                <p>{pkg.description}</p>

                <div className="requested-card__tiers-preview">
                  <Receipt size={13} />
                  <span>
                    {pkg.priceTiers.length} pricing{" "}
                    {pkg.priceTiers.length === 1 ? "tier" : "tiers"} • {pkg.itinerary.length}-stage itinerary
                  </span>
                </div>

                <span className="text-link requested-card__cta">
                  View breakdown &amp; itinerary <ArrowRight size={14} />
                </span>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {activeCat === "All" && filteredPackages.length > 6 && (
        <div className="requested-more-wrap">
          <button
            type="button"
            className="requested-more-btn"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? (
              <>
                Show fewer packages <ChevronUp size={15} />
              </>
            ) : (
              <>
                Show all {filteredPackages.length} quoted packages <ChevronDown size={15} />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
