import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  CheckCircle2,
  Calendar,
  Users,
  MapPin,
  Mail,
  Phone,
  User,
  Globe,
  Layers,
  Receipt,
} from "lucide-react";
import { featuredSafaris, safariPackages, vespersServices } from "../data/siteContent";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedSafariTitle?: string;
  selectedTierInfo?: string;
  bundledServices?: string[];
}

export function BookingModal({
  isOpen,
  onClose,
  selectedSafariTitle,
  selectedTierInfo,
  bundledServices = [],
}: BookingModalProps) {
  const [safariTitle, setSafariTitle] = useState(
    selectedSafariTitle || featuredSafaris[0]?.title || "The Mara, Uncovered"
  );
  const [formData, setFormData] = useState({
    customerName: "",
    email: "",
    phone: "",
    nationality: "Kenya",
    travelers: 2,
    travelDate: "",
    specialRequests: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successReference, setSuccessReference] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (selectedSafariTitle && isOpen) {
      setSafariTitle(selectedSafariTitle);
    }
  }, [selectedSafariTitle, isOpen]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";
    const refCode = `VES-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, "0")}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    try {
      const safariIndex = featuredSafaris.findIndex((s) => s.title === safariTitle);
      const packageId = safariIndex >= 0 ? safariIndex + 1 : 1;
      const tierSuffix = selectedTierInfo ? ` | Tier: ${selectedTierInfo}` : "";
      const bundleSuffix =
        bundledServices.length > 0 ? ` | Bundled Services: ${bundledServices.join(", ")}` : "";

      const payload = {
        package: packageId,
        customer_name: formData.customerName,
        email: formData.email,
        phone: formData.phone,
        nationality: formData.nationality,
        travelers: Number(formData.travelers),
        travel_date: formData.travelDate || new Date().toISOString().split("T")[0],
        special_requests: `[Selection: ${safariTitle}${tierSuffix}${bundleSuffix}] ${formData.specialRequests}`,
      };

      const response = await fetch(`${apiBaseUrl}/bookings/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const data = await response.json();
        setSuccessReference(data.booking_reference || refCode);
      } else {
        const offlineBookings = JSON.parse(localStorage.getItem("vespers_inquiries") || "[]");
        offlineBookings.push({
          ...payload,
          booking_reference: refCode,
          created_at: new Date().toISOString(),
        });
        localStorage.setItem("vespers_inquiries", JSON.stringify(offlineBookings));
        setSuccessReference(refCode);
      }
    } catch {
      const offlineBookings = JSON.parse(localStorage.getItem("vespers_inquiries") || "[]");
      offlineBookings.push({
        ...formData,
        safariTitle,
        selectedTierInfo,
        bundledServices,
        booking_reference: refCode,
        created_at: new Date().toISOString(),
      });
      localStorage.setItem("vespers_inquiries", JSON.stringify(offlineBookings));
      setSuccessReference(refCode);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSuccessReference(null);
    setErrorMsg(null);
    onClose();
  };

  const getNotesPlaceholder = () => {
    if (safariTitle.includes("Car Rental")) {
      return "Preferred vehicle (4x4 Land Cruiser / Prado / Van), self-drive or chauffeur, pickup city & return date...";
    }
    if (safariTitle.includes("Flight")) {
      return "Departure airport (JKIA / Wilson), destination airstrip, preferred dates & passenger names...";
    }
    if (safariTitle.includes("Hiking") || safariTitle.includes("Mount Kenya")) {
      return "Preferred peak or trail (Mt. Kenya Sirimon, Kilimanjaro, Longonot), fitness level & gear requirements...";
    }
    return "Special milestones, resident vs non-resident status, lodge preference, dietary notes, balloon safaris...";
  };

  const additionalPackages = safariPackages.filter(
    (p) => !featuredSafaris.some((f) => f.title === p.title)
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
          <motion.div
            className="modal-card"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0, 0, 0.2, 1] }}
          >
            <button className="modal-close" onClick={onClose} aria-label="Close modal">
              <X size={20} />
            </button>

            {successReference ? (
              <div className="modal-success">
                <img
                  src="/logo/vespers-logo-light.png"
                  alt="Vespers Safaris Kenya"
                  className="modal-brand-logo modal-brand-logo--center"
                />
                <CheckCircle2 size={50} className="modal-success__icon" />
                <p className="eyebrow eyebrow--orange">INQUIRY RECEIVED</p>
                <h2>
                  Your journey<br />
                  <em>begins now.</em>
                </h2>
                <p className="modal-success__copy">
                  Thank you for entrusting Vespers with your African journey. Our specialist will reach out within 24 hours with a tailored plan and availability confirmation.
                </p>
                <div className="modal-success__ref">
                  <span>BOOKING REFERENCE</span>
                  <strong>{successReference}</strong>
                </div>
                <button className="button button--orange" onClick={handleReset}>
                  Close &amp; Explore
                </button>
              </div>
            ) : (
              <div>
                <img
                  src="/logo/vespers-logo-light.png"
                  alt="Vespers Safaris Kenya"
                  className="modal-brand-logo"
                />
                <p className="eyebrow eyebrow--orange">BESPOKE TRAVEL INQUIRY</p>
                <h2>
                  Plan your<br />
                  <em>African Escape.</em>
                </h2>
                <p className="modal-subtitle">
                  Tell us what you are dreaming of—safaris, hikes, 4x4 rentals, or bush flights—and we will tailor every detail.
                </p>

                {selectedTierInfo && (
                  <div className="modal-bundle-box">
                    <div className="modal-bundle-box__header">
                      <Receipt size={14} />
                      <span>SELECTED PACKAGE OPTION</span>
                    </div>
                    <div className="modal-bundle-chips">
                      <span className="modal-bundle-chip">{selectedTierInfo}</span>
                    </div>
                  </div>
                )}

                {bundledServices.length > 0 && (
                  <div className="modal-bundle-box">
                    <div className="modal-bundle-box__header">
                      <Layers size={14} />
                      <span>COMBINED TRIP STACK ({bundledServices.length})</span>
                    </div>
                    <div className="modal-bundle-chips">
                      {bundledServices.map((item) => (
                        <span key={item} className="modal-bundle-chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {errorMsg && <div className="modal-error">{errorMsg}</div>}

                <form onSubmit={handleSubmit} className="modal-form">
                  <div className="form-group">
                    <label htmlFor="safariTitle">Select Journey or Service</label>
                    <div className="input-wrap">
                      <MapPin size={16} className="input-icon" />
                      <select
                        id="safariTitle"
                        name="safariTitle"
                        value={safariTitle}
                        onChange={(e) => setSafariTitle(e.target.value)}
                        required
                      >
                        <optgroup label="Featured Safari Journeys">
                          {featuredSafaris.map((s) => (
                            <option key={s.title} value={s.title}>
                              {s.title} ({s.region})
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="Most Requested Quoted Packages">
                          {additionalPackages.map((pkg) => (
                            <option key={pkg.id} value={pkg.title}>
                              {pkg.title} ({pkg.headlinePrice})
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="Vespers Services & Rentals">
                          {vespersServices.map((service) => (
                            <option key={service.id} value={service.title}>
                              {service.title} — {service.startingPrice}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="Bespoke & Combined">
                          <option value="Custom African Itinerary">Custom African Itinerary</option>
                          <option value="Custom Combined Itinerary">Custom Combined Itinerary</option>
                        </optgroup>
                      </select>
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label htmlFor="customerName">Full Name</label>
                      <div className="input-wrap">
                        <User size={16} className="input-icon" />
                        <input
                          id="customerName"
                          type="text"
                          name="customerName"
                          placeholder="e.g. Evelyn Ndung'u"
                          value={formData.customerName}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Email Address</label>
                      <div className="input-wrap">
                        <Mail size={16} className="input-icon" />
                        <input
                          id="email"
                          type="email"
                          name="email"
                          placeholder="evelyn@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-grid-3">
                    <div className="form-group">
                      <label htmlFor="phone">Phone / WhatsApp</label>
                      <div className="input-wrap">
                        <Phone size={16} className="input-icon" />
                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          placeholder="+254 723 851 297"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="nationality">Nationality / Country</label>
                      <div className="input-wrap">
                        <Globe size={16} className="input-icon" />
                        <input
                          id="nationality"
                          type="text"
                          name="nationality"
                          placeholder="Kenya, UK, USA..."
                          value={formData.nationality}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="travelers">Travelers</label>
                      <div className="input-wrap">
                        <Users size={16} className="input-icon" />
                        <input
                          id="travelers"
                          type="number"
                          name="travelers"
                          min="1"
                          max="30"
                          value={formData.travelers}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="travelDate">Preferred Travel Date</label>
                    <div className="input-wrap">
                      <Calendar size={16} className="input-icon" />
                      <input
                        id="travelDate"
                        type="date"
                        name="travelDate"
                        value={formData.travelDate}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="specialRequests">Preferences or Notes (Optional)</label>
                    <textarea
                      id="specialRequests"
                      name="specialRequests"
                      rows={3}
                      placeholder={getNotesPlaceholder()}
                      value={formData.specialRequests}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="modal-actions">
                    <button type="submit" className="button button--orange" disabled={isSubmitting}>
                      {isSubmitting ? "Submitting Inquiry..." : "Submit Inquiry"}
                    </button>
                    <button type="button" className="button button--outline" onClick={onClose}>
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
