export const CATEGORIES = [
  { value: 'HOTELES', label: 'Hoteles', iconName: 'Building2' },
  { value: 'VUELOS', label: 'Vuelos', iconName: 'Plane' },
  { value: 'CRUCEROS', label: 'Cruceros', iconName: 'Ship' },
  { value: 'YATES', label: 'Yates', iconName: 'Anchor' },
  { value: 'TOURS', label: 'Tours', iconName: 'Compass' },
  { value: 'TRASLADOS', label: 'Traslados', iconName: 'CarFront' },
  { value: 'ALQUILERES', label: 'Alquileres', iconName: 'KeyRound' },
  { value: 'RESTAURANTES', label: 'Restaurantes', iconName: 'Utensils' },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((item) => [item.value, item])
);

export const REGIONS = [
  { value: 'NACIONAL', label: 'Nacional (Venezuela)' },
  { value: 'LATINOAMERICA', label: 'Latinoamérica' },
  { value: 'CARIBE', label: 'Caribe' },
  { value: 'EUROPA', label: 'Europa' },
];

export const REGION_MAP = Object.fromEntries(
  REGIONS.map((item) => [item.value, item])
);

export const RESERVATION_STATUSES = [
  {
    value: 'PENDIENTE',
    label: 'Pendiente',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    value: 'EN_GESTION',
    label: 'En Gestión',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    value: 'CONFIRMADA',
    label: 'Confirmada',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    value: 'CANCELADA',
    label: 'Cancelada',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
  },
];

export const STATUS_MAP = Object.fromEntries(
  RESERVATION_STATUSES.map((item) => [item.value, item])
);

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'pt_admin_token',
  TRIP_ITEMS: 'pt_trip_items',
};

export const FALLBACK_IMAGE_URL =
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80';
