/**
 * Silver Spring Observatory - Category Data
 * 
 * Metadata for each image category/gallery section.
 */

import { CategoryInfo, Category } from '@/lib/types';
import { getCategoryImageCount } from './images';

export const categories: CategoryInfo[] = [
  {
    slug: 'galaxies',
    title: 'Galaxies',
    pluralTitle: 'Galaxies',
    description: 'Deep sky images of galaxies captured from Silver Spring Observatory and remote locations. Includes spiral galaxies, elliptical galaxies, interacting galaxy pairs, and more.',
    heroImage: '/images/galaxies/M51_LRGB_gradient_H85.jpg',
  },
  {
    slug: 'galaxy-clusters',
    title: 'Galaxy Clusters',
    pluralTitle: 'Galaxy Clusters',
    description: 'Images of galaxy clusters - gravitationally bound collections of hundreds to thousands of galaxies, representing some of the largest structures in the universe.',
    heroImage: '/images/galaxies/NGC7331_LRGB_H85.jpg',
  },
  {
    slug: 'star-clusters',
    title: 'Star Clusters',
    pluralTitle: 'Star Clusters',
    description: 'Open clusters and globular clusters captured through CCD imaging. These stellar groupings range from loose associations to dense spherical collections of ancient stars.',
  },
  {
    slug: 'nebulae',
    title: 'Nebulae',
    pluralTitle: 'Nebulae',
    description: 'Emission nebulae, planetary nebulae, reflection nebulae, and dark nebulae. Interstellar clouds of gas and dust that are stellar nurseries or remnants of dying stars.',
    heroImage: '/images/nebulae/M27_LRGB_H85.jpg',
  },
  {
    slug: 'supernovae',
    title: 'Supernovae',
    pluralTitle: 'Supernovae',
    description: 'Observations and images of supernovae - the explosive deaths of massive stars. These transient events can briefly outshine entire galaxies.',
    heroImage: '/images/supernovae/SN2004et_RGB_H85.jpg',
  },
  {
    slug: 'asteroids',
    title: 'Asteroids',
    pluralTitle: 'Asteroids',
    description: 'Asteroid observations and imaging, including the asteroid (99862) "Kenlevin" named for Ken Levin. Tracking observations showing asteroid motion against background stars.',
    heroImage: '/images/asteroids/astero2.gif',
  },
  {
    slug: 'minor-planets',
    title: 'Minor Planets',
    pluralTitle: 'Minor Planets',
    description: 'A survey to recover faint, nearly lost asteroids from Silver Spring Observatory, September 2005 to February 2006: every target frame, night by night, with the checks behind each reported position.',
    heroImage: '/images/asteroids/archive/20051002_Combo0a.jpg',
  },
  {
    slug: 'exoplanets',
    title: 'Exoplanets',
    pluralTitle: 'Exoplanets',
    description: 'Exoplanet transit observations and related data. Detecting planets around other stars through photometric measurements.',
    heroImage: '/images/exoplanets/WASP1.jpg',
  },
  {
    slug: 'oklahoma',
    title: 'Oklahoma Observatory',
    pluralTitle: 'Oklahoma Observatory',
    description: 'Images from our newest observatory at the Texas Astronomical Society dark site in Caddo, Oklahoma, taken remotely from home.',
    heroImage: '/images/oklahoma/M42_TAS.jpg',
  },
];

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return categories.find(c => c.slug === slug);
}

export function getCategoriesWithCounts(): (CategoryInfo & { imageCount: number })[] {
  return categories.map(cat => ({
    ...cat,
    imageCount: getCategoryImageCount(cat.slug),
  }));
}
