/**
 * Core type definitions for AI Tool Finder
 */

import { Localized } from '@/lib/localize';

export type PricingType = 'Free' | 'Paid' | 'Freemium';

export type CategoryType =
  | 'Writing'
  | 'Image Generation'
  | 'Video Creation'
  | 'Coding'
  | 'Audio'
  | 'Research';

export interface AITool {
  id: string;
  name: string;
  description: Localized;
  /** Domain of the tool's website, used to load its favicon */
  logo: string;
  category: CategoryType;
  pricing: PricingType;
  url: string;
  tags: string[];
  trending?: boolean;
}

export interface FilterState {
  category: CategoryType | 'All';
  pricing: PricingType | 'All';
  showTrending: boolean;
  searchQuery: string;
}

export interface CategoryCard {
  name: CategoryType;
  description: Localized;
  toolCount: number;
  gradient: string;
}
