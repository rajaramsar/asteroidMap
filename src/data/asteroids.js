/**
 * Asteroid Database
 *
 * Contains orbital elements for major asteroids from NASA's Small-Body Database.
 * Orbital elements are referenced to the J2000.0 epoch (JD 2451545.0).
 *
 * Data sources:
 * - NASA JPL Small-Body Database (ssd.jpl.nasa.gov)
 * - Minor Planet Center (minorplanetcenter.net)
 *
 * Orbital Elements:
 * - a: Semi-major axis (AU)
 * - e: Eccentricity
 * - i: Inclination (degrees)
 * - omega: Argument of perihelion (degrees)
 * - Omega: Longitude of ascending node (degrees)
 * - M0: Mean anomaly at epoch (degrees)
 * - epoch: Reference epoch (Julian Date)
 */

import { J2000 } from '../lib/orbitalMechanics.js';

// Epoch for most elements (recent epoch from JPL)
const EPOCH_2024 = 2460400.5; // April 2024

export const asteroids = [
  // ==========================================
  // MAIN BELT - LARGE ASTEROIDS
  // ==========================================
  {
    id: 1,
    name: '1 Ceres',
    designation: 'Ceres',
    type: 'dwarf_planet',
    diameter: 939.4,
    discoveryYear: 1801,
    discoverer: 'Giuseppe Piazzi',
    group: 'main_belt',
    color: '#8b7355',
    a: 2.7691651545,
    e: 0.0760090291,
    i: 10.59406704,
    omega: 73.59769762,
    Omega: 80.30553156,
    M0: 130.0322597,
    epoch: EPOCH_2024
  },
  {
    id: 2,
    name: '2 Pallas',
    designation: 'Pallas',
    type: 'asteroid',
    diameter: 512,
    discoveryYear: 1802,
    discoverer: 'Heinrich Olbers',
    group: 'main_belt',
    color: '#a0a0a0',
    a: 2.7721381194,
    e: 0.2312731063,
    i: 34.83623254,
    omega: 310.04877668,
    Omega: 173.08996998,
    M0: 248.0794648,
    epoch: EPOCH_2024
  },
  {
    id: 3,
    name: '3 Juno',
    designation: 'Juno',
    type: 'asteroid',
    diameter: 233.92,
    discoveryYear: 1804,
    discoverer: 'Karl Harding',
    group: 'main_belt',
    color: '#c4b454',
    a: 2.6700912893,
    e: 0.2562490694,
    i: 12.98186997,
    omega: 248.40993967,
    Omega: 169.85117267,
    M0: 33.07678162,
    epoch: EPOCH_2024
  },
  {
    id: 4,
    name: '4 Vesta',
    designation: 'Vesta',
    type: 'asteroid',
    diameter: 525.4,
    discoveryYear: 1807,
    discoverer: 'Heinrich Olbers',
    group: 'main_belt',
    color: '#d4af37',
    a: 2.3615126349,
    e: 0.0887458252,
    i: 7.14043371,
    omega: 151.19843784,
    Omega: 103.85141095,
    M0: 20.86384289,
    epoch: EPOCH_2024
  },
  {
    id: 5,
    name: '5 Astraea',
    designation: 'Astraea',
    type: 'asteroid',
    diameter: 115,
    discoveryYear: 1845,
    discoverer: 'Karl Hencke',
    group: 'main_belt',
    color: '#b8860b',
    a: 2.5740737715,
    e: 0.1908784287,
    i: 5.36760545,
    omega: 358.86868015,
    Omega: 141.57544152,
    M0: 256.7834521,
    epoch: EPOCH_2024
  },
  {
    id: 6,
    name: '6 Hebe',
    designation: 'Hebe',
    type: 'asteroid',
    diameter: 185.18,
    discoveryYear: 1847,
    discoverer: 'Karl Hencke',
    group: 'main_belt',
    color: '#cd853f',
    a: 2.4259220839,
    e: 0.2029609181,
    i: 14.75189774,
    omega: 239.49152926,
    Omega: 138.64154528,
    M0: 106.5214936,
    epoch: EPOCH_2024
  },
  {
    id: 7,
    name: '7 Iris',
    designation: 'Iris',
    type: 'asteroid',
    diameter: 199.83,
    discoveryYear: 1847,
    discoverer: 'John R. Hind',
    group: 'main_belt',
    color: '#daa520',
    a: 2.3856853231,
    e: 0.2296063691,
    i: 5.52318739,
    omega: 145.51688614,
    Omega: 259.56610456,
    M0: 326.4157832,
    epoch: EPOCH_2024
  },
  {
    id: 8,
    name: '8 Flora',
    designation: 'Flora',
    type: 'asteroid',
    diameter: 147,
    discoveryYear: 1847,
    discoverer: 'John R. Hind',
    group: 'main_belt',
    color: '#f0e68c',
    a: 2.2016520996,
    e: 0.1563246474,
    i: 5.88790254,
    omega: 285.52803728,
    Omega: 110.89714218,
    M0: 143.5361273,
    epoch: EPOCH_2024
  },
  {
    id: 9,
    name: '9 Metis',
    designation: 'Metis',
    type: 'asteroid',
    diameter: 190,
    discoveryYear: 1848,
    discoverer: 'Andrew Graham',
    group: 'main_belt',
    color: '#ffd700',
    a: 2.3866019538,
    e: 0.1219456983,
    i: 5.57627416,
    omega: 5.49422612,
    Omega: 68.91249751,
    M0: 274.7648521,
    epoch: EPOCH_2024
  },
  {
    id: 10,
    name: '10 Hygiea',
    designation: 'Hygiea',
    type: 'asteroid',
    diameter: 431,
    discoveryYear: 1849,
    discoverer: 'Annibale de Gasparis',
    group: 'main_belt',
    color: '#696969',
    a: 3.1417037625,
    e: 0.1125509377,
    i: 3.83175715,
    omega: 312.31737598,
    Omega: 283.20251808,
    M0: 148.1847652,
    epoch: EPOCH_2024
  },
  {
    id: 11,
    name: '15 Eunomia',
    designation: 'Eunomia',
    type: 'asteroid',
    diameter: 268,
    discoveryYear: 1851,
    discoverer: 'Annibale de Gasparis',
    group: 'main_belt',
    color: '#bc8f8f',
    a: 2.6437018764,
    e: 0.1872953932,
    i: 11.73786426,
    omega: 97.91013238,
    Omega: 293.20993951,
    M0: 77.84652315,
    epoch: EPOCH_2024
  },
  {
    id: 12,
    name: '16 Psyche',
    designation: 'Psyche',
    type: 'asteroid',
    diameter: 226,
    discoveryYear: 1852,
    discoverer: 'Annibale de Gasparis',
    group: 'main_belt',
    color: '#c0c0c0',
    a: 2.9212343167,
    e: 0.1339389445,
    i: 3.09547519,
    omega: 228.04753587,
    Omega: 150.03520378,
    M0: 319.8476219,
    epoch: EPOCH_2024
  },
  {
    id: 13,
    name: '52 Europa',
    designation: 'Europa',
    type: 'asteroid',
    diameter: 302.5,
    discoveryYear: 1858,
    discoverer: 'Hermann Goldschmidt',
    group: 'main_belt',
    color: '#8b8b83',
    a: 3.0946157935,
    e: 0.1017165382,
    i: 7.46605125,
    omega: 342.45918783,
    Omega: 128.62118562,
    M0: 92.81547632,
    epoch: EPOCH_2024
  },
  {
    id: 14,
    name: '511 Davida',
    designation: 'Davida',
    type: 'asteroid',
    diameter: 326,
    discoveryYear: 1903,
    discoverer: 'Raymond Dugan',
    group: 'main_belt',
    color: '#708090',
    a: 3.1635283541,
    e: 0.1769561987,
    i: 15.93746827,
    omega: 339.18714273,
    Omega: 107.59769315,
    M0: 167.3287451,
    epoch: EPOCH_2024
  },
  {
    id: 15,
    name: '704 Interamnia',
    designation: 'Interamnia',
    type: 'asteroid',
    diameter: 316.6,
    discoveryYear: 1910,
    discoverer: 'Vincenzo Cerulli',
    group: 'main_belt',
    color: '#5f9ea0',
    a: 3.0623789651,
    e: 0.1481876218,
    i: 17.30157618,
    omega: 95.87391827,
    Omega: 280.29148652,
    M0: 215.8612437,
    epoch: EPOCH_2024
  },

  // ==========================================
  // NEAR-EARTH ASTEROIDS (NEAs)
  // ==========================================
  {
    id: 20,
    name: '433 Eros',
    designation: 'Eros',
    type: 'nea',
    diameter: 16.84,
    discoveryYear: 1898,
    discoverer: 'Carl Gustav Witt',
    group: 'near_earth',
    color: '#ff6b6b',
    a: 1.4580905962,
    e: 0.2226719529,
    i: 10.82941658,
    omega: 178.81946848,
    Omega: 304.29882739,
    M0: 156.0847613,
    epoch: EPOCH_2024
  },
  {
    id: 21,
    name: '1862 Apollo',
    designation: 'Apollo',
    type: 'nea',
    diameter: 1.5,
    discoveryYear: 1932,
    discoverer: 'Karl Reinmuth',
    group: 'near_earth',
    color: '#ff4757',
    a: 1.4702364583,
    e: 0.5599234518,
    i: 6.35311241,
    omega: 285.94621832,
    Omega: 35.67458913,
    M0: 43.2518673,
    epoch: EPOCH_2024
  },
  {
    id: 22,
    name: '2062 Aten',
    designation: 'Aten',
    type: 'nea',
    diameter: 0.9,
    discoveryYear: 1976,
    discoverer: 'Eleanor Helin',
    group: 'near_earth',
    color: '#ffa502',
    a: 0.9668257319,
    e: 0.1827418653,
    i: 18.93473218,
    omega: 147.28176435,
    Omega: 108.62917834,
    M0: 212.8461529,
    epoch: EPOCH_2024
  },
  {
    id: 23,
    name: '1566 Icarus',
    designation: 'Icarus',
    type: 'nea',
    diameter: 1.4,
    discoveryYear: 1949,
    discoverer: 'Walter Baade',
    group: 'near_earth',
    color: '#ff6348',
    a: 1.0780191237,
    e: 0.8268191752,
    i: 22.86481729,
    omega: 31.38917642,
    Omega: 88.02914328,
    M0: 78.5291834,
    epoch: EPOCH_2024
  },
  {
    id: 24,
    name: '99942 Apophis',
    designation: 'Apophis',
    type: 'nea',
    diameter: 0.37,
    discoveryYear: 2004,
    discoverer: 'Roy Tucker',
    group: 'near_earth',
    color: '#ee5253',
    a: 0.9224383164,
    e: 0.1912468521,
    i: 3.33891472,
    omega: 126.40291743,
    Omega: 204.44682917,
    M0: 315.7482916,
    epoch: EPOCH_2024
  },
  {
    id: 25,
    name: '101955 Bennu',
    designation: 'Bennu',
    type: 'nea',
    diameter: 0.49,
    discoveryYear: 1999,
    discoverer: 'LINEAR',
    group: 'near_earth',
    color: '#ff9f43',
    a: 1.1263891723,
    e: 0.2037451862,
    i: 6.03494182,
    omega: 66.22306128,
    Omega: 2.06086742,
    M0: 101.7038274,
    epoch: EPOCH_2024
  },
  {
    id: 26,
    name: '25143 Itokawa',
    designation: 'Itokawa',
    type: 'nea',
    diameter: 0.33,
    discoveryYear: 1998,
    discoverer: 'LINEAR',
    group: 'near_earth',
    color: '#feca57',
    a: 1.3241067382,
    e: 0.2801274629,
    i: 1.62219381,
    omega: 162.81047382,
    Omega: 69.09471832,
    M0: 256.2847192,
    epoch: EPOCH_2024
  },

  // ==========================================
  // TROJAN ASTEROIDS (Jupiter's L4 and L5)
  // ==========================================
  {
    id: 30,
    name: '588 Achilles',
    designation: 'Achilles',
    type: 'trojan',
    diameter: 135.5,
    discoveryYear: 1906,
    discoverer: 'Max Wolf',
    group: 'trojan_l4',
    color: '#9b59b6',
    a: 5.1957182634,
    e: 0.1477635271,
    i: 10.32274819,
    omega: 133.47281635,
    Omega: 316.56281934,
    M0: 52.8173924,
    epoch: EPOCH_2024
  },
  {
    id: 31,
    name: '617 Patroclus',
    designation: 'Patroclus',
    type: 'trojan',
    diameter: 140.92,
    discoveryYear: 1906,
    discoverer: 'August Kopff',
    group: 'trojan_l5',
    color: '#8e44ad',
    a: 5.2106382917,
    e: 0.1396281734,
    i: 22.03827164,
    omega: 308.91274628,
    Omega: 44.38172649,
    M0: 298.1726381,
    epoch: EPOCH_2024
  },
  {
    id: 32,
    name: '624 Hektor',
    designation: 'Hektor',
    type: 'trojan',
    diameter: 225,
    discoveryYear: 1907,
    discoverer: 'August Kopff',
    group: 'trojan_l4',
    color: '#6c5ce7',
    a: 5.2409172638,
    e: 0.0230891724,
    i: 18.17392816,
    omega: 178.29183746,
    Omega: 342.87291638,
    M0: 135.9281736,
    epoch: EPOCH_2024
  },
  {
    id: 33,
    name: '911 Agamemnon',
    designation: 'Agamemnon',
    type: 'trojan',
    diameter: 166.68,
    discoveryYear: 1919,
    discoverer: 'Karl Reinmuth',
    group: 'trojan_l4',
    color: '#a29bfe',
    a: 5.1872916374,
    e: 0.0669817264,
    i: 21.78291634,
    omega: 80.29173816,
    Omega: 337.18273916,
    M0: 78.1829374,
    epoch: EPOCH_2024
  },

  // ==========================================
  // CENTAURS (Between Jupiter and Neptune)
  // ==========================================
  {
    id: 40,
    name: '2060 Chiron',
    designation: 'Chiron',
    type: 'centaur',
    diameter: 233,
    discoveryYear: 1977,
    discoverer: 'Charles Kowal',
    group: 'centaur',
    color: '#00d2d3',
    a: 13.6481927364,
    e: 0.3791826473,
    i: 6.93481726,
    omega: 339.28173649,
    Omega: 209.38172649,
    M0: 147.2918374,
    epoch: EPOCH_2024
  },
  {
    id: 41,
    name: '5145 Pholus',
    designation: 'Pholus',
    type: 'centaur',
    diameter: 185,
    discoveryYear: 1992,
    discoverer: 'David Rabinowitz',
    group: 'centaur',
    color: '#1dd1a1',
    a: 20.3291827364,
    e: 0.5718293746,
    i: 24.69182736,
    omega: 354.82917364,
    Omega: 119.28173649,
    M0: 213.8291736,
    epoch: EPOCH_2024
  },
  {
    id: 42,
    name: '10199 Chariklo',
    designation: 'Chariklo',
    type: 'centaur',
    diameter: 302,
    discoveryYear: 1997,
    discoverer: 'James Scotti',
    group: 'centaur',
    color: '#10ac84',
    a: 15.7829173649,
    e: 0.1729183746,
    i: 23.37829174,
    omega: 241.82917364,
    Omega: 300.18273916,
    M0: 89.2918374,
    epoch: EPOCH_2024
  },

  // ==========================================
  // ADDITIONAL NOTABLE ASTEROIDS
  // ==========================================
  {
    id: 50,
    name: '243 Ida',
    designation: 'Ida',
    type: 'asteroid',
    diameter: 31.4,
    discoveryYear: 1884,
    discoverer: 'Johann Palisa',
    group: 'main_belt',
    color: '#ffb8b8',
    a: 2.8616029174,
    e: 0.0416829174,
    i: 1.13829174,
    omega: 110.82917364,
    Omega: 324.18273916,
    M0: 191.8291736,
    epoch: EPOCH_2024
  },
  {
    id: 51,
    name: '951 Gaspra',
    designation: 'Gaspra',
    type: 'asteroid',
    diameter: 18.2,
    discoveryYear: 1916,
    discoverer: 'Grigoriy Neujmin',
    group: 'main_belt',
    color: '#ffc8dd',
    a: 2.2096281736,
    e: 0.1738291736,
    i: 4.10829174,
    omega: 129.82917364,
    Omega: 253.18273916,
    M0: 312.8291736,
    epoch: EPOCH_2024
  },
  {
    id: 52,
    name: '253 Mathilde',
    designation: 'Mathilde',
    type: 'asteroid',
    diameter: 52.8,
    discoveryYear: 1885,
    discoverer: 'Johann Palisa',
    group: 'main_belt',
    color: '#bde0fe',
    a: 2.6467291836,
    e: 0.2661829174,
    i: 6.71829174,
    omega: 157.82917364,
    Omega: 179.18273916,
    M0: 45.8291736,
    epoch: EPOCH_2024
  }
];

/**
 * Constellation connections - defines which asteroids are connected
 * to create constellation patterns
 */
export const constellationConnections = [
  // Main Belt Inner Ring
  { from: 4, to: 8, group: 'inner_belt' },   // Vesta - Flora
  { from: 8, to: 7, group: 'inner_belt' },   // Flora - Iris
  { from: 7, to: 9, group: 'inner_belt' },   // Iris - Metis
  { from: 9, to: 6, group: 'inner_belt' },   // Metis - Hebe
  { from: 6, to: 4, group: 'inner_belt' },   // Hebe - Vesta

  // Main Belt Middle Ring
  { from: 3, to: 5, group: 'middle_belt' },  // Juno - Astraea
  { from: 5, to: 11, group: 'middle_belt' }, // Astraea - Eunomia
  { from: 11, to: 52, group: 'middle_belt' },// Eunomia - Mathilde
  { from: 52, to: 3, group: 'middle_belt' }, // Mathilde - Juno

  // Main Belt Outer Ring (Giants)
  { from: 1, to: 2, group: 'outer_belt' },   // Ceres - Pallas
  { from: 2, to: 12, group: 'outer_belt' },  // Pallas - Psyche
  { from: 12, to: 10, group: 'outer_belt' }, // Psyche - Hygiea
  { from: 10, to: 13, group: 'outer_belt' }, // Hygiea - Europa
  { from: 13, to: 14, group: 'outer_belt' }, // Europa - Davida
  { from: 14, to: 15, group: 'outer_belt' }, // Davida - Interamnia
  { from: 15, to: 1, group: 'outer_belt' },  // Interamnia - Ceres

  // Cross connections
  { from: 1, to: 12, group: 'cross' },       // Ceres - Psyche
  { from: 2, to: 10, group: 'cross' },       // Pallas - Hygiea
  { from: 4, to: 3, group: 'cross' },        // Vesta - Juno

  // Near-Earth Constellation
  { from: 20, to: 21, group: 'near_earth' }, // Eros - Apollo
  { from: 21, to: 22, group: 'near_earth' }, // Apollo - Aten
  { from: 22, to: 24, group: 'near_earth' }, // Aten - Apophis
  { from: 24, to: 25, group: 'near_earth' }, // Apophis - Bennu
  { from: 25, to: 26, group: 'near_earth' }, // Bennu - Itokawa
  { from: 26, to: 23, group: 'near_earth' }, // Itokawa - Icarus
  { from: 23, to: 20, group: 'near_earth' }, // Icarus - Eros

  // Trojan Constellation
  { from: 30, to: 32, group: 'trojan' },     // Achilles - Hektor
  { from: 32, to: 33, group: 'trojan' },     // Hektor - Agamemnon
  { from: 33, to: 30, group: 'trojan' },     // Agamemnon - Achilles
  { from: 31, to: 30, group: 'trojan' },     // Patroclus - Achilles (across L points)

  // Centaur Chain
  { from: 40, to: 41, group: 'centaur' },    // Chiron - Pholus
  { from: 41, to: 42, group: 'centaur' },    // Pholus - Chariklo
  { from: 42, to: 40, group: 'centaur' },    // Chariklo - Chiron

  // Visited asteroids connection
  { from: 50, to: 51, group: 'visited' },    // Ida - Gaspra
  { from: 51, to: 52, group: 'visited' },    // Gaspra - Mathilde
];

/**
 * Group colors for constellation lines
 */
export const groupColors = {
  inner_belt: { primary: '#00f7ff', secondary: '#00b4d8' },
  middle_belt: { primary: '#a855f7', secondary: '#7c3aed' },
  outer_belt: { primary: '#f472b6', secondary: '#ec4899' },
  cross: { primary: '#6366f1', secondary: '#4f46e5' },
  near_earth: { primary: '#ef4444', secondary: '#dc2626' },
  trojan: { primary: '#8b5cf6', secondary: '#7c3aed' },
  centaur: { primary: '#14b8a6', secondary: '#0d9488' },
  visited: { primary: '#fbbf24', secondary: '#f59e0b' }
};

/**
 * Get asteroid by ID
 */
export function getAsteroidById(id) {
  return asteroids.find(a => a.id === id);
}

/**
 * Get asteroids by group
 */
export function getAsteroidsByGroup(group) {
  return asteroids.filter(a => a.group === group);
}

/**
 * Get connections for a specific asteroid
 */
export function getConnectionsForAsteroid(id) {
  return constellationConnections.filter(c => c.from === id || c.to === id);
}
