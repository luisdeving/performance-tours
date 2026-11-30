export const SEED_SERVICES = [
  // 1. HOTELES
  {
    title: 'Posada Boutique Coralina — Los Roques',
    category: 'HOTELES',
    region: 'NACIONAL',
    destination: 'Archipiélago de Los Roques, Venezuela',
    description:
      'Estadía en posada boutique frente al Gran Roque con atención personalizada, habitaciones climatizadas y gastronomía marina fresca ideal para escapadas de playa.',
    includes:
      'Alojamiento por noche, desayuno caribeño, cena gourmet, traslados internos en Gran Roque y cavas con hidratación para cayos cercanos.',
    price_reference: 320.0,
    is_price_from: true,
    image_url:
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80',
    is_featured: true,
    is_active: true,
  },
  {
    title: 'Hotel Gran Meliá Palacio de los Duques',
    category: 'HOTELES',
    region: 'EUROPA',
    destination: 'Madrid, España',
    description:
      'Alojamiento cinco estrellas en el corazón histórico de Madrid, a pasos del Palacio Real y la Gran Vía, con jardín privado y spa de bienestar.',
    includes:
      'Noche en habitación Deluxe, desayuno buffet internacional, acceso a zona wellness y Wi-Fi de alta velocidad.',
    price_reference: 410.0,
    is_price_from: true,
    image_url:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    is_featured: false,
    is_active: true,
  },

  // 2. VUELOS
  {
    title: 'Vuelo Ida y Vuelta Caracas – Madrid',
    category: 'VUELOS',
    region: 'EUROPA',
    destination: 'Madrid, España',
    description:
      'Tarifa aérea referencial en cabina económica con aerolíneas asociadas, opciones de conexión cómoda y asistencia previa al embarque por nuestros asesores.',
    includes:
      'Boleto ida y vuelta, equipaje de mano (10 kg), 1 maleta facturada de 23 kg y gestión de selección de asientos según disponibilidad.',
    price_reference: 890.0,
    is_price_from: true,
    image_url:
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80',
    is_featured: true,
    is_active: true,
  },
  {
    title: 'Vuelo Nacional Caracas – Porlamar (Margarita)',
    category: 'VUELOS',
    region: 'NACIONAL',
    destination: 'Isla de Margarita, Venezuela',
    description:
      'Conexión aérea directa desde Maiquetía hacia la Isla de Margarita con horarios matutinos y vespertinos ideales para fines de semana o vacaciones familiares.',
    includes:
      'Boleto aéreo ida y vuelta, equipaje de mano de 8 kg, equipaje facturado de 20 kg y tasas aeroportuarias referenciales.',
    price_reference: 165.0,
    is_price_from: true,
    image_url:
      'https://images.unsplash.com/photo-1529074963764-98f45c47344b?auto=format&fit=crop&w=1200&q=80',
    is_featured: false,
    is_active: true,
  },

  // 3. CRUCEROS
  {
    title: 'Crucero Caribe Sur & Antillas 7 Noches',
    category: 'CRUCEROS',
    region: 'CARIBE',
    destination: 'Cartagena, Aruba y Curazao',
    description:
      'Travesía de 7 noches por las islas del Caribe Sur a bordo de barco resort con entretenimiento nocturno, piscinas, clubes juveniles y restaurantes temáticos.',
    includes:
      'Cabina interior o con balcón (según cotización), pensión completa en restaurantes principales, espectáculos a bordo y tasas portuarias base.',
    price_reference: 1150.0,
    is_price_from: true,
    image_url:
      'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1200&q=80',
    is_featured: true,
    is_active: true,
  },
  {
    title: 'Crucero Mediterráneo Clásico 8 Días',
    category: 'CRUCEROS',
    region: 'EUROPA',
    destination: 'Barcelona, Roma y Nápoles',
    description:
      'Itinerario cultural y gastronómico recorriendo los principales puertos de España e Italia con escala diaria para descubrir ciudades históricas.',
    includes:
      'Alojamiento 7 noches a bordo, comidas buffet y a la carta incluidas, actividades recreativas y entretenimiento en vivo.',
    price_reference: 1380.0,
    is_price_from: true,
    image_url:
      'https://images.unsplash.com/photo-1599640842225-85d111c60e6b?auto=format&fit=crop&w=1200&q=80',
    is_featured: false,
    is_active: true,
  },

  // 4. YATES
  {
    title: 'Full Day en Catamarán Privado — Isla de Margarita',
    category: 'YATES',
    region: 'NACIONAL',
    destination: 'Isla de Coche y Cubagua, Venezuela',
    description:
      'Navegación privada o en grupo reducido hacia las aguas turquesas de Coche y Cubagua con música a bordo, solárium y paradas para snorkel.',
    includes:
      'Tripulación certificada, capitán, almuerzo marinero a bordo, bebidas nacionales, equipo de snorkel y combustible de ruta estándar.',
    price_reference: 680.0,
    is_price_from: true,
    image_url:
      'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=1200&q=80',
    is_featured: true,
    is_active: true,
  },
  {
    title: 'Paseo en Yate de Lujo — Punta Cana',
    category: 'YATES',
    region: 'CARIBE',
    destination: 'Punta Cana, República Dominicana',
    description:
      'Experiencia exclusiva de medio día bordeando la costa de Bávaro con parada en piscina natural, música y coctelería tropical.',
    includes:
      'Chárter privado de 4 horas, capitán y marinero, barra libre estándar, snacks tropicales y chalecos salvavidas.',
    price_reference: 790.0,
    is_price_from: true,
    image_url:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
    is_featured: false,
    is_active: true,
  },

  // 5. TOURS
  {
    title: 'Expedición Salto Ángel y Laguna de Canaima (3D/2N)',
    category: 'TOURS',
    region: 'NACIONAL',
    destination: 'Parque Nacional Canaima, Venezuela',
    description:
      'Aventura guiada hacia la caída de agua más alta del mundo navegando por el río Carrao y explorando los saltos El Sapo y Hacha.',
    includes:
      'Excursión fluvial en curiara, guía especializado, 2 noches en campamento turístico, alimentación completa durante la estadía y traslados locales.',
    price_reference: 650.0,
    is_price_from: true,
    image_url:
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80',
    is_featured: true,
    is_active: true,
  },
  {
    title: 'City Tour Histórico & Islas del Rosario — Cartagena',
    category: 'TOURS',
    region: 'LATINOAMERICA',
    destination: 'Cartagena de Indias, Colombia',
    description:
      'Recorrido guiado por la Ciudad Amurallada y el Castillo San Felipe combinado con día de playa en las cristalinas Islas del Rosario.',
    includes:
      'Guía bilingüe certificado, entradas al Castillo San Felipe, lancha ida y vuelta a Islas del Rosario y almuerzo típico caribeño.',
    price_reference: 145.0,
    is_price_from: false,
    image_url:
      'https://images.unsplash.com/photo-1583531352515-8884af319dc1?auto=format&fit=crop&w=1200&q=80',
    is_featured: false,
    is_active: true,
  },

  // 6. TRASLADOS
  {
    title: 'Traslado Privado Aeropuerto Cancún – Zona Hotelera',
    category: 'TRASLADOS',
    region: 'LATINOAMERICA',
    destination: 'Cancún y Riviera Maya, México',
    description:
      'Servicio puerta a puerta en camioneta climatizada con monitoreo de vuelo en tiempo real y recibimiento personalizado en terminal de llegadas.',
    includes:
      'Vehículo privado para hasta 6 pasajeros, conductor bilingüe, aire acondicionado, espacio para equipaje y peajes incluidos.',
    price_reference: 55.0,
    is_price_from: true,
    image_url:
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80',
    is_featured: false,
    is_active: true,
  },
  {
    title: 'Transfer Ejecutivo Aeropuerto Charles de Gaulle – París Centro',
    category: 'TRASLADOS',
    region: 'EUROPA',
    destination: 'París, Francia',
    description:
      'Traslado directo en sedán o van ejecutiva desde CDG hasta tu hotel en París sin esperas ni transbordos en transporte público.',
    includes:
      'Recepción con cartel personalizado, 60 minutos de espera gratuita tras aterrizaje, Wi-Fi a bordo y asistencia con equipaje.',
    price_reference: 95.0,
    is_price_from: false,
    image_url:
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    is_featured: false,
    is_active: true,
  },

  // 7. ALQUILERES
  {
    title: 'Alquiler de SUV 4x4 por Día — Mérida y Los Andes',
    category: 'ALQUILERES',
    region: 'NACIONAL',
    destination: 'Mérida, Venezuela',
    description:
      'Vehículo SUV 4x4 ideal para recorrer los páramos andinos, Mucuchíes y el Pico El Águila con total comodidad y seguridad.',
    includes:
      'Renta por 24 horas, kilometraje libre dentro de ruta acordada, seguro básico de responsabilidad civil y asistencia vial 24/7.',
    price_reference: 110.0,
    is_price_from: true,
    image_url:
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80',
    is_featured: false,
    is_active: true,
  },
  {
    title: 'Villa Vacacional Frente al Mar (4 Habitaciones) — Aruba',
    category: 'ALQUILERES',
    region: 'CARIBE',
    destination: 'Palm Beach, Aruba',
    description:
      'Propiedad privada completamente equipada para familias o grupos de hasta 8 personas, con piscina privada, terraza BBQ y acceso cercano a la playa.',
    includes:
      'Alquiler por noche de la villa completa, limpieza de entrada, Wi-Fi fibra óptica, cocina equipada y estacionamiento privado.',
    price_reference: 460.0,
    is_price_from: true,
    image_url:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    is_featured: true,
    is_active: true,
  },

  // 8. RESTAURANTES
  {
    title: 'Cena Degustación & Show de Tango — Buenos Aires',
    category: 'RESTAURANTES',
    region: 'LATINOAMERICA',
    destination: 'Puerto Madero / San Telmo, Argentina',
    description:
      'Reserva de mesa VIP en casa histórica de tango porteño con menú de tres pasos de parrilla argentina, vinos Malbec y espectáculo en vivo.',
    includes:
      'Reserva de mesa preferencial, entrada, plato principal a elección, postre, 1 copa o botella compartida según plan y show de tango.',
    price_reference: 120.0,
    is_price_from: true,
    image_url:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    is_featured: false,
    is_active: true,
  },
  {
    title: 'Experiencia Gastronómica Trattoria Romana — Roma',
    category: 'RESTAURANTES',
    region: 'EUROPA',
    destination: 'Trastevere, Roma, Italia',
    description:
      'Mesa reservada en reconocida trattoria de cocina romana tradicional con menú degustación de pastas artesanales y maridaje local.',
    includes:
      'Gestión de reserva garantizada sin filas, antipasto para compartir, primer y segundo plato tradicional, tiramisú artesanal y espresso.',
    price_reference: 85.0,
    is_price_from: true,
    image_url:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    is_featured: false,
    is_active: true,
  },
];
