import { createContext, useContext } from "react";

export type BookingTab = "message" | "call";
export type BookingOptions = { tab?: BookingTab; pkg?: string };

export type BookingContextValue = {
  /** Open the booking popup. */
  open: (options?: BookingOptions) => void;
  /** Click handler for a call to action that keeps its href as the no-JS fallback. */
  cta: (options?: BookingOptions) => (e: React.MouseEvent) => void;
};

export const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within StudioBookingProvider");
  return ctx;
}
