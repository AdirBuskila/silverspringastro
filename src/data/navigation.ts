/**
 * Navigation Data
 * 
 * Site navigation structure matching the original website.
 */

import { NavItem } from '@/lib/types';

export const mainNavigation: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Galaxies', href: '/galaxies' },
  { label: 'Galaxy Clusters', href: '/galaxy-clusters' },
  { label: 'Star Clusters', href: '/star-clusters' },
  { label: 'Nebulae', href: '/nebulae' },
  { label: 'Supernovae', href: '/supernovae' },
  { label: 'Asteroids', href: '/asteroids' },
  { label: 'Minor Planets', href: '/minor-planets' },
  { label: 'Exoplanets', href: '/exoplanets' },
  { label: 'Oklahoma', href: '/oklahoma' },
];

export const secondaryNavigation: NavItem[] = [
  { label: 'Equipment', href: '/equipment' },
  { label: 'About', href: '/about' },
  { label: 'Family & Travel', href: '/travel' },
];

export const allNavigation: NavItem[] = [
  ...mainNavigation,
  ...secondaryNavigation,
];

