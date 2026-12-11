import { clsx, type ClassValue } from "clsx";

export function cn(...girdiler: ClassValue[]): string {
  return clsx(...girdiler);
}
