/**
 * Solar System Planets - Orbital Elements
 *
 * Accurate orbital elements from NASA JPL Horizons System
 * Reference: https://ssd.jpl.nasa.gov/planets/approx_pos.html
 *
 * These are the Keplerian elements for J2000.0 epoch with
 * rates of change for higher accuracy over time.
 *
 * Source: NASA JPL Solar System Dynamics
 * https://ssd.jpl.nasa.gov/
 *
 * Orbital Elements:
 * - a: Semi-major axis (AU)
 * - e: Eccentricity
 * - i: Inclination to ecliptic (degrees)
 * - omega: Argument of perihelion (degrees)
 * - Omega: Longitude of ascending node (degrees)
 * - L0: Mean longitude at epoch (degrees)
 * - n: Mean motion (degrees/day) - calculated from a
 *
 * For mean anomaly: M = L0 - omega - Omega (approximately)
 */

import { J2000 } from '../lib/orbitalMechanics.js';

/**
 * Planet data with accurate JPL orbital elements
 * Elements are for J2000.0 epoch (JD 2451545.0)
 * Data source: NASA JPL Horizons
 */
export const planets = [
  {
    id: 'mercury',
    name: 'Mercury',
    symbol: '☿',
    color: '#b5b5b5',
    emissiveColor: '#8a8a8a',
    size: 0.08,       // Visual size (scaled for visibility)
    actualDiameter: 4879,  // km
    // JPL Keplerian Elements (J2000)
    a: 0.38709927,
    e: 0.20563593,
    i: 7.00497902,
    omega: 29.12703035,     // Argument of perihelion
    Omega: 48.33076593,     // Longitude of ascending node
    M0: 174.79252722,       // Mean anomaly at J2000
    epoch: J2000,
    n: 4.09233445,          // Mean motion (deg/day)
    description: 'Smallest planet, closest to Sun'
  },
  {
    id: 'venus',
    name: 'Venus',
    symbol: '♀',
    color: '#e6c87a',
    emissiveColor: '#c9a84a',
    size: 0.12,
    actualDiameter: 12104,
    a: 0.72333566,
    e: 0.00677672,
    i: 3.39467605,
    omega: 54.92262463,
    Omega: 76.67984255,
    M0: 50.37663232,
    epoch: J2000,
    n: 1.60213034,
    description: 'Hottest planet, thick atmosphere'
  },
  {
    id: 'earth',
    name: 'Earth',
    symbol: '⊕',
    color: '#4fa5ff',
    emissiveColor: '#2d7dd2',
    size: 0.12,
    actualDiameter: 12742,
    a: 1.00000261,
    e: 0.01671123,
    i: 0.00001531,
    omega: 102.93768193,   // = longitude of perihelion (node undefined for i~0)
    Omega: 0.0,
    M0: -2.47311027,       // L - varpi = 100.46457166 - 102.93768193
    epoch: J2000,
    n: 0.98560028,
    description: 'Our home planet'
  },
  {
    id: 'mars',
    name: 'Mars',
    symbol: '♂',
    color: '#e27b58',
    emissiveColor: '#c44d34',
    size: 0.10,
    actualDiameter: 6779,
    a: 1.52371034,
    e: 0.09339410,
    i: 1.84969142,
    omega: -73.50316850,
    Omega: 49.55953891,
    M0: 19.39019754,       // L - varpi = -4.55343205 - (-23.94362959)
    epoch: J2000,
    n: 0.52402068,
    description: 'The Red Planet, has largest volcano'
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    symbol: '♃',
    color: '#d4a574',
    emissiveColor: '#b8824d',
    size: 0.35,
    actualDiameter: 139820,
    a: 5.20288700,
    e: 0.04838624,
    i: 1.30439695,
    omega: -85.74542926,
    Omega: 100.47390909,
    M0: 19.66796068,
    epoch: J2000,
    n: 0.08308529,
    description: 'Largest planet, Great Red Spot'
  },
  {
    id: 'saturn',
    name: 'Saturn',
    symbol: '♄',
    color: '#f4d59e',
    emissiveColor: '#d4b56e',
    size: 0.30,
    actualDiameter: 116460,
    a: 9.53667594,
    e: 0.05386179,
    i: 2.48599187,
    omega: -21.06354617,
    Omega: 113.66242448,
    M0: 317.35536592,
    epoch: J2000,
    n: 0.03349791,
    description: 'Famous ring system'
  },
  {
    id: 'uranus',
    name: 'Uranus',
    symbol: '⛢',
    color: '#9fd5d1',
    emissiveColor: '#6fb5b0',
    size: 0.22,
    actualDiameter: 50724,
    a: 19.18916464,
    e: 0.04725744,
    i: 0.77263783,
    omega: 96.93735127,
    Omega: 74.01692503,
    M0: 142.28382821,
    epoch: J2000,
    n: 0.01176905,
    description: 'Rotates on its side'
  },
  {
    id: 'neptune',
    name: 'Neptune',
    symbol: '♆',
    color: '#5b7fde',
    emissiveColor: '#3a5cb8',
    size: 0.20,
    actualDiameter: 49244,
    a: 30.06992276,
    e: 0.00859048,
    i: 1.77004347,
    omega: -86.81946347,
    Omega: 131.78422574,
    M0: -100.08479196,     // L - varpi = -55.12002969 - 44.96476227
    epoch: J2000,
    n: 0.00606020,
    description: 'Windiest planet, deep blue color'
  }
];

/**
 * Dwarf planets and other notable bodies
 */
export const dwarfPlanets = [
  {
    id: 'pluto',
    name: 'Pluto',
    symbol: '♇',
    color: '#c9b89d',
    emissiveColor: '#a89070',
    size: 0.06,
    actualDiameter: 2376,
    a: 39.48211675,
    e: 0.24882730,
    i: 17.14001206,
    omega: 113.76497945,
    Omega: 110.30393684,
    M0: 14.86012204,
    epoch: J2000,
    n: 0.00397460,
    description: 'Dwarf planet, Kuiper Belt'
  }
];

/**
 * Asteroid belt boundaries (approximate)
 * Inner edge: ~2.1 AU (influenced by Mars)
 * Outer edge: ~3.3 AU (influenced by Jupiter)
 * Main concentration: 2.2 - 3.2 AU
 */
export const asteroidBelt = {
  innerRadius: 2.1,   // AU
  outerRadius: 3.3,   // AU
  peakDensity: 2.7,   // AU (where most asteroids are)
  thickness: 0.5      // AU (vertical spread due to inclinations)
};

/**
 * Kuiper Belt boundaries (approximate)
 */
export const kuiperBelt = {
  innerRadius: 30,    // AU (near Neptune)
  outerRadius: 50,    // AU
  classicalStart: 42, // AU (classical Kuiper Belt starts)
  classicalEnd: 48    // AU
};

/**
 * Get planet by ID
 */
export function getPlanetById(id) {
  return planets.find(p => p.id === id);
}

/**
 * Get all inner planets (Mercury, Venus, Earth, Mars)
 */
export function getInnerPlanets() {
  return planets.filter(p => p.a < 2);
}

/**
 * Get all outer planets (Jupiter, Saturn, Uranus, Neptune)
 */
export function getOuterPlanets() {
  return planets.filter(p => p.a >= 2);
}
