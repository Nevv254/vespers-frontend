import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { vespersServices, type ServiceItem } from "../data/siteContent";
import { ServiceIcon } from "./ServiceIcon";

export function ServicesSpotlight() {
  const navigate = useNavigate();
  const [activePreview, setActivePreview] = useState<ServiceItem>(vespersServices[0]);

  const handleGoToService = (serviceId?: string) => {
    if (serviceId) {
      navigate(`/services?service=${encodeURIComponent(serviceId)}`);
    } else {
      navigate("/services");
    }
  };

  return (
    <section className="services-spotlight section-pad" id="services-preview">
      <div className="page-shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow eyebrow--orange">EVERYTHING UNDER ONE ROOF</p>
            <h2>
              Crafted safaris &amp;<br />
              <em>seamless logistics.</em>
            </h2>
          </div>
          <div className="services-spotlight__aside">
            <p className="section-heading__aside">
              From bespoke savannah escapes and budget group departures to mountain hikes, 4x4 rentals, and bush flights—click any service to explore our Services tab.
            </p>
            <button
              type="button"
              className="text-link services-spotlight__top-link"
              onClick={() => handleGoToService()}
            >
              Open full services hub <ArrowRight size={15} />
            </button>
          </div>
        </div>

        <div className="spotlight-layout">
          {/* Interactive Featured Preview Card (stationary frame, smooth content transition) */}
          <div
            className="spotlight-feature"
            onClick={() => handleGoToService(activePreview.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleGoToService(activePreview.id);
              }
            }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activePreview.image}
                src={activePreview.image}
                alt={activePreview.imageAlt}
                className="spotlight-feature__img"
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.25 }}
              />
            </AnimatePresence>
            <div className="spotlight-feature__overlay" />
            <div className="spotlight-feature__top">
              <span className="spotlight-pill">
                <Sparkles size={12} /> {activePreview.category}
              </span>
              <span className="spotlight-price">{activePreview.startingPrice}</span>
            </div>
            <motion.div
              key={activePreview.id}
              className="spotlight-feature__body"
              initial={{ opacity: 0.6 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.22 }}
            >
              <p className="eyebrow">{activePreview.tagline}</p>
              <h3>{activePreview.title}</h3>
              <p>{activePreview.description}</p>
              <ul className="spotlight-highlights">
                {activePreview.highlights.slice(0, 2).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <span className="spotlight-feature__cta">
                Explore {activePreview.title} in Services <ArrowRight size={16} />
              </span>
            </motion.div>
          </div>

          {/* Lively Interactive Services List */}
          <div className="spotlight-list">
            {vespersServices.map((service, index) => {
              const isActive = activePreview.id === service.id;
              return (
                <motion.button
                  key={service.id}
                  type="button"
                  className={`spotlight-item ${isActive ? "spotlight-item--active" : ""}`}
                  onMouseEnter={() => setActivePreview(service)}
                  onFocus={() => setActivePreview(service)}
                  onClick={() => handleGoToService(service.id)}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4, delay: index * 0.03 }}
                >
                  <span className="spotlight-item__icon">
                    <ServiceIcon name={service.icon} size={18} />
                  </span>
                  <div className="spotlight-item__text">
                    <div className="spotlight-item__meta">
                      <span>{service.category}</span>
                      <span>{service.startingPrice}</span>
                    </div>
                    <h4>{service.title}</h4>
                  </div>
                  <span className="spotlight-item__arrow">
                    <ArrowRight size={16} />
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="center-action">
          <button
            type="button"
            className="button button--orange"
            onClick={() => handleGoToService()}
          >
            Explore all {vespersServices.length} services <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
