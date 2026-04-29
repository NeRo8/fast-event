import { format, parseISO } from "date-fns";

export const formatDate = (iso: string) =>
  format(parseISO(iso), "MMMM d, yyyy 'at' HH:mm");

export const formatDateShort = (iso: string) =>
  format(parseISO(iso), "MMM d, yyyy");
