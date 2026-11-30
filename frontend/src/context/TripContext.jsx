import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { STORAGE_KEYS } from '../config/constants.js';

const TripContext = createContext(null);

function loadInitialItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TRIP_ITEMS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        Number.isInteger(item.service_id) &&
        item.service_id > 0 &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

export function TripProvider({ children }) {
  const [items, setItems] = useState(loadInitialItems);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.TRIP_ITEMS, JSON.stringify(items));
    } catch {
      // Ignora errores de cuota en almacenamiento local
    }
  }, [items]);

  const addItem = useCallback((service, quantity = 1) => {
    const safeQty = Math.max(1, Number(quantity) || 1);
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.service_id === service.id
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? {
                ...item,
                quantity: Math.min(100, item.quantity + safeQty),
                service,
              }
            : item
        );
      }
      return [
        ...prev,
        {
          service_id: service.id,
          quantity: safeQty,
          service,
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback((serviceId, quantity) => {
    const parsed = Number(quantity);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setItems((prev) => prev.filter((item) => item.service_id !== serviceId));
      return;
    }
    const clamped = Math.min(100, Math.floor(parsed));
    setItems((prev) =>
      prev.map((item) =>
        item.service_id === serviceId ? { ...item, quantity: clamped } : item
      )
    );
  }, []);

  const removeItem = useCallback((serviceId) => {
    setItems((prev) => prev.filter((item) => item.service_id !== serviceId));
  }, []);

  const clearTrip = useCallback(() => {
    setItems([]);
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const totalItemsCount = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items]
  );

  const totalEstimated = useMemo(
    () =>
      items.reduce(
        (acc, item) =>
          acc + Number(item.service?.price_reference || 0) * item.quantity,
        0
      ),
    [items]
  );

  return (
    <TripContext.Provider
      value={{
        items,
        totalItemsCount,
        totalEstimated,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        addItem,
        updateQuantity,
        removeItem,
        clearTrip,
      }}
    >
      {children}
    </TripContext.Provider>
  );
}

export function useTrip() {
  const context = useContext(TripContext);
  if (!context) {
    throw new Error('useTrip debe utilizarse dentro de TripProvider.');
  }
  return context;
}
