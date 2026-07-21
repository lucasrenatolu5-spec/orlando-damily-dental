import type { LucideIcon } from 'lucide-react';

export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  icon?: LucideIcon;
  image?: string;
  title: string;
  description: string;
}

export interface TrustBadge {
  rating: number;
  reviewCount: number;
}
