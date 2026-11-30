import {
  Anchor,
  Building2,
  CarFront,
  Compass,
  KeyRound,
  Plane,
  Ship,
  Utensils,
} from 'lucide-react';

const ICON_COMPONENTS = {
  HOTELES: Building2,
  VUELOS: Plane,
  CRUCEROS: Ship,
  YATES: Anchor,
  TOURS: Compass,
  TRASLADOS: CarFront,
  ALQUILERES: KeyRound,
  RESTAURANTES: Utensils,
};

export default function CategoryIcon({ category, className = 'w-4 h-4' }) {
  const Icon = ICON_COMPONENTS[category] || Compass;
  return <Icon className={className} aria-hidden="true" />;
}
