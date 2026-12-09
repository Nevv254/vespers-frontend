import { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Layers,
  Plus,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  serviceCategories,
  serviceFaqs,
  vespersServices,
  type SafariPackage,
  type ServiceCategory,
  type ServiceItem,
} from "../data/siteContent";
import { ServiceIcon } from "../components/ServiceIcon";
import { MostRequestedPackages } from "../components/MostRequestedPackages";

interface ServicesPageProps {
  onOpenBooking: (serviceTitle: string, bundledServices?: string[]) => void;
  onSelectPackage?: (pkg: SafariPackage) => void;
}

export function ServicesPage({ onOpenBooking, onSelectPackage }: ServicesPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get("category") as ServiceCategory) || "All";
  const highlightedServiceId = searchParams.get("service");

  const [activeCategory, setActiveCategory] = useState<ServiceCategory>(
    serviceCategories.includes(initialCategory) ? initialCategory : "All"
  );
  const [selectedDetailService, setSelectedDetailService] = useState<ServiceItem | null>(null);
  const [tripBundle, setTripBundle] = useState<string[]>([]);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  // Scroll smoothly to a highlighted service if navigated with ?service=...
  useEffect(() => {
    if (!highlightedServiceId) return;
    const found = vespersServices.find((s) => s.id === highlightedServiceId);
    if (found) {
      setActiveCategory("All");
      const timer = setTimeout(() => {
        const el = document.getElementById(`service-${highlightedServiceId}`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 220);
      return () => clearTimeout(timer);
    }
  }, [highlightedServiceId]);

  const filteredServices = useMemo(() => {
    if (activeCategory === "All") return vespersServices;
    return vespersServices.filter((service) => service.category === activeCategory);
  }, [activeCategory]);

  const handleSelectCategory = (category: ServiceCategory) => {
    setActiveCategory(category);
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("service");
    if (category === "All") {
      nextParams.delete("category");
    } else {
      nextParams.set("category", category);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const toggleBundleItem = (title: string) => {
    setTripBundle((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const handleRequestBundle = () => {
    if (tripBundle.length === 0) return;
    onOpenBooking("Custom Combined Itinerary", tripBundle);
  };

  return (
    <div className="services-page">
      {/* Editorial Hero */}
      <section className="services-hero">
        <div className="services-hero__bg" />
        <div className="services-hero__shade" />
        <div className="page-shell services-hero__content">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0, 0, 0.2, 1] }}
          >
            <div className="services-breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Services</span>
            </div>
            <p className="eyebrow hero__eyebrow">VESPERS TRAVEL CONCIERGE</p>
            <h1>
              Every journey,<br />
              <em>thoughtfully equipped.</em>
            </h1>
            <p className="services-hero__lead">
              Whether you are dreaming of a private fly-in safari, a value-smart group departure, an alpine summit hike, a rugged 4x4 Land Cruiser, or seamless bush flights—explore and combine everything in one place.
            </p>
            <div className="services-hero__actions">
              <a className="button button--orange" href="#services-catalog">
                Browse all services <ArrowRight size={16} />
              </a>
              <button
                type="button"
                className="button button--text-light"
                onClick={() => onOpenBooking("Custom Combined Itinerary")}
              >
                Speak with a planner
              </button>
            </div>
          </motion.div>

          <motion.div
            className="services-hero__stats"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0, 0, 0.2, 1] }}
          >
            <div className="services-stat">
              <span className="services-stat__num">08</span>
              <span className="services-stat__label">Curated travel &amp; safari services</span>
            </div>
            <div className="services-stat">
              <span className="services-stat__num">24/7</span>
              <span className="services-stat__label">On-ground East Africa support</span>
            </div>
            <div className="services-stat">
              <span className="services-stat__num">100%</span>
              <span className="services-stat__label">Flexible mix &amp; match planning</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Filter + Catalog */}
      <section className="services-catalog section-pad" id="services-catalog">
        <div className="page-shell">
          <div className="services-toolbar">
            <div className="services-tabs" role="tablist" aria-label="Service categories">
              {serviceCategories.map((category) => {
                const count =
                  category === "All"
                    ? vespersServices.length
                    : vespersServices.filter((s) => s.category === category).length;
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`services-tab ${active ? "services-tab--active" : ""}`}
                    onClick={() => handleSelectCategory(category)}
                  >
                    {active && (
                      <motion.span
                        layoutId="service-tab-indicator"
                        className="services-tab__bg"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      />
                    )}
                    <span className="services-tab__label">{category}</span>
                    <span className="services-tab__count">{count}</span>
                  </button>
                );
              })}
            </div>

            <p className="services-toolbar__hint">
              <Layers size={14} /> Tip: Add multiple services to build one combined quote.
            </p>
          </div>

          <motion.div layout className="services-grid">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service, idx) => {
                const isBundled = tripBundle.includes(service.title);
                const isHighlighted = highlightedServiceId === service.id;
                return (
                  <motion.article
                    layout
                    key={service.id}
                    id={`service-${service.id}`}
                    className={`service-card ${isHighlighted ? "service-card--highlighted" : ""} ${isBundled ? "service-card--bundled" : ""}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                  >
                    <div
                      className="service-card__media"
                      onClick={() => setSelectedDetailService(service)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedDetailService(service);
                        }
                      }}
                    >
                      <img src={service.image} alt={service.imageAlt} />
                      <div className="service-card__media-overlay" />
                      <span className="service-card__badge">
                        <ServiceIcon name={service.icon} size={14} />
                        {service.category}
                      </span>
                      <span className="service-card__num">0{idx + 1}</span>
                      <span className="service-card__price">{service.startingPrice}</span>
                    </div>

                    <div className="service-card__body">
                      <p className="eyebrow eyebrow--orange service-card__tagline">
                        {service.tagline}
                      </p>
                      <h3>{service.title}</h3>
                      <p className="service-card__desc">{service.description}</p>

                      <ul className="service-card__highlights">
                        {service.highlights.map((item) => (
                          <li key={item}>
                            <Check size={14} className="service-card__check" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="service-card__footer">
                        <div className="service-card__turnaround">
                          <Clock size={13} />
                          <span>{service.turnaround}</span>
                        </div>
                        <button
                          type="button"
                          className="service-card__details-btn"
                          onClick={() => setSelectedDetailService(service)}
                        >
                          View {service.optionsTitle.toLowerCase()}
                        </button>
                      </div>

                      <div className="service-card__actions">
                        <button
                          type="button"
                          className="button button--orange service-card__btn"
                          onClick={() => onOpenBooking(service.title)}
                        >
                          Inquire now <ArrowRight size={15} />
                        </button>
                        <button
                          type="button"
                          className={`button service-card__bundle-btn ${isBundled ? "service-card__bundle-btn--added" : "button--outline"}`}
                          onClick={() => toggleBundleItem(service.title)}
                        >
                          {isBundled ? (
                            <>
                              <Check size={15} /> Added
                            </>
                          ) : (
                            <>
                              <Plus size={15} /> Add to trip
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {onSelectPackage && (
        <section className="services-quoted-band section-pad">
          <div className="page-shell">
            <MostRequestedPackages onSelectPackage={onSelectPackage} />
          </div>
        </section>
      )}

      {/* Why Book With Vespers Band */}
      <section className="services-pillars">
        <div className="page-shell">
          <div className="section-heading section-heading--light">
            <div>
              <p className="eyebrow eyebrow--orange">THE VESPERS STANDARD</p>
              <h2>
                One team.<br />
                <em>Zero friction.</em>
              </h2>
            </div>
            <p className="section-heading__aside">
              Instead of juggling separate safari operators, car hire companies, and flight desks, Vespers aligns every moving piece under one thoughtful itinerary.
            </p>
          </div>

          <div className="pillars-grid">
            <div className="pillar-card">
              <span className="pillar-card__icon">
                <Sparkles size={20} />
              </span>
              <h3>Single Point of Contact</h3>
              <p>
                Your safari specialist coordinates park fees, 4x4 dispatch, bush flights, mountain crew, and coastal transfers together.
              </p>
            </div>
            <div className="pillar-card">
              <span className="pillar-card__icon">
                <ShieldCheck size={20} />
              </span>
              <h3>Vetted Vehicles &amp; Crew</h3>
              <p>
                Every Land Cruiser, mountain guide, and camp partner is inspected for reliability, safety standards, and warm Kenyan hospitality.
              </p>
            </div>
            <div className="pillar-card">
              <span className="pillar-card__icon">
                <Clock size={20} />
              </span>
              <h3>Clear, Honest Pricing</h3>
              <p>
                Whether choosing a budget group safari or a private charter itinerary, you get itemized quotes with zero surprise add-ons.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service FAQ Accordion */}
      <section className="services-faq section-pad">
        <div className="page-shell services-faq__layout">
          <div>
            <p className="eyebrow eyebrow--orange">GOOD TO KNOW</p>
            <h2>
              Common questions,<br />
              <em>clear answers.</em>
            </h2>
            <p className="body-copy">
              Planning a multi-stop Kenyan adventure? Here is how our services work together. Still unsure? Reach out and we will build a tailored plan within 24 hours.
            </p>
            <button
              type="button"
              className="button button--orange"
              style={{ marginTop: 28 }}
              onClick={() => onOpenBooking("Custom Combined Itinerary")}
            >
              Ask our specialists <ArrowRight size={16} />
            </button>
          </div>

          <div className="faq-list">
            {serviceFaqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question} className={`faq-item ${isOpen ? "faq-item--open" : ""}`}>
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown size={18} className="faq-chevron" />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        style={{ overflow: "hidden" }}
                      >
                        <p className="faq-answer">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Floating Bundle Bar when services are selected */}
      <AnimatePresence>
        {tripBundle.length > 0 && (
          <motion.div
            className="bundle-bar"
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0, 0, 0.2, 1] }}
          >
            <div className="page-shell bundle-bar__inner">
              <div className="bundle-bar__info">
                <span className="bundle-bar__badge">{tripBundle.length}</span>
                <div>
                  <strong>Your Custom Trip Stack</strong>
                  <p>{tripBundle.join(" • ")}</p>
                </div>
              </div>
              <div className="bundle-bar__actions">
                <button
                  type="button"
                  className="bundle-bar__clear"
                  onClick={() => setTripBundle([])}
                >
                  Clear
                </button>
                <button
                  type="button"
                  className="button button--orange"
                  onClick={handleRequestBundle}
                >
                  Request Combined Quote <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedDetailService && (
          <div
            className="modal-backdrop"
            onClick={() => setSelectedDetailService(null)}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              className="service-detail-modal"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.28 }}
            >
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedDetailService(null)}
                aria-label="Close service details"
              >
                <X size={20} />
              </button>

              <div className="service-detail-modal__hero">
                <img src={selectedDetailService.image} alt={selectedDetailService.imageAlt} />
                <div className="service-detail-modal__hero-shade" />
                <div className="service-detail-modal__hero-text">
                  <span className="spotlight-pill">{selectedDetailService.category}</span>
                  <h2>{selectedDetailService.title}</h2>
                </div>
              </div>

              <div className="service-detail-modal__content">
                <div className="service-detail-modal__meta">
                  <span>{selectedDetailService.startingPrice}</span>
                  <span>•</span>
                  <span>{selectedDetailService.turnaround}</span>
                </div>
                <p className="service-detail-modal__desc">{selectedDetailService.description}</p>

                <h4>{selectedDetailService.optionsTitle}</h4>
                <div className="service-options-list">
                  {selectedDetailService.options.map((opt) => (
                    <div key={opt.name} className="service-option-row">
                      <div className="service-option-row__top">
                        <strong>{opt.name}</strong>
                        {opt.badge && <span className="service-option-badge">{opt.badge}</span>}
                      </div>
                      <p>{opt.detail}</p>
                    </div>
                  ))}
                </div>

                <h4>Included Standards</h4>
                <ul className="service-card__highlights">
                  {selectedDetailService.highlights.map((item) => (
                    <li key={item}>
                      <Check size={14} className="service-card__check" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="modal-actions" style={{ marginTop: 24 }}>
                  <button
                    type="button"
                    className="button button--orange"
                    onClick={() => {
                      const title = selectedDetailService.title;
                      setSelectedDetailService(null);
                      onOpenBooking(title);
                    }}
                  >
                    Inquire about {selectedDetailService.title} <ArrowRight size={15} />
                  </button>
                  <button
                    type="button"
                    className="button button--outline"
                    onClick={() => {
                      toggleBundleItem(selectedDetailService.title);
                      setSelectedDetailService(null);
                    }}
                  >
                    {tripBundle.includes(selectedDetailService.title)
                      ? "Remove from Trip Stack"
                      : "+ Add to Trip Stack"}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
