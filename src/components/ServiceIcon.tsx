import {
  Compass,
  Wallet,
  Mountain,
  Car,
  Plane,
  Navigation,
  Waves,
  BedDouble,
} from "lucide-react";
import type { ServiceIconKey } from "../data/siteContent";

interface ServiceIconProps {
  name: ServiceIconKey;
  size?: number;
  className?: string;
}

export function ServiceIcon({ name, size = 18, className }: ServiceIconProps) {
  switch (name) {
    case "compass":
      return <Compass size={size} className={className} />;
    case "wallet":
      return <Wallet size={size} className={className} />;
    case "mountain":
      return <Mountain size={size} className={className} />;
    case "car":
      return <Car size={size} className={className} />;
    case "plane":
      return <Plane size={size} className={className} />;
    case "navigation":
      return <Navigation size={size} className={className} />;
    case "waves":
      return <Waves size={size} className={className} />;
    case "bed":
      return <BedDouble size={size} className={className} />;
  }
}
