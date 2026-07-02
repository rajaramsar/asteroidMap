/**
 * Orbital Mechanics Library
 *
 * Calculates precise positions of celestial bodies based on Keplerian orbital elements.
 * Uses standard astronomical formulas for position calculation.
 */

// Astronomical constants
export const AU_TO_KM = 149597870.7; // 1 AU in kilometers
export const DEG_TO_RAD = Math.PI / 180;
export const RAD_TO_DEG = 180 / Math.PI;

// Julian Date reference epoch (J2000.0)
export const J2000 = 2451545.0; // January 1, 2000, 12:00 TT

/**
 * Convert a calendar date to Julian Date
 * @param {number} year - Full year (e.g., 2024)
 * @param {number} month - Month (1-12)
 * @param {number} day - Day of month (can include fractional day)
 * @returns {number} Julian Date
 */
export function dateToJulianDate(year, month, day) {
  // Handle January and February as months 13 and 14 of the previous year
  if (month <= 2) {
    year -= 1;
    month += 12;
  }

  const A = Math.floor(year / 100);
  const B = 2 - A + Math.floor(A / 4);

  const JD = Math.floor(365.25 * (year + 4716)) +
             Math.floor(30.6001 * (month + 1)) +
             day + B - 1524.5;

  return JD;
}

/**
 * Convert Julian Date to calendar date
 * @param {number} jd - Julian Date
 * @returns {{year: number, month: number, day: number}}
 */
export function julianDateToDate(jd) {
  const Z = Math.floor(jd + 0.5);
  const F = jd + 0.5 - Z;

  let A;
  if (Z < 2299161) {
    A = Z;
  } else {
    const alpha = Math.floor((Z - 1867216.25) / 36524.25);
    A = Z + 1 + alpha - Math.floor(alpha / 4);
  }

  const B = A + 1524;
  const C = Math.floor((B - 122.1) / 365.25);
  const D = Math.floor(365.25 * C);
  const E = Math.floor((B - D) / 30.6001);

  const day = B - D - Math.floor(30.6001 * E) + F;
  const month = E < 14 ? E - 1 : E - 13;
  const year = month > 2 ? C - 4716 : C - 4715;

  return { year, month, day: Math.floor(day) };
}

/**
 * Solve Kepler's equation using Newton-Raphson iteration
 * @param {number} M - Mean anomaly in radians
 * @param {number} e - Eccentricity
 * @param {number} tolerance - Convergence tolerance
 * @param {number} maxIterations - Maximum iterations
 * @returns {number} Eccentric anomaly in radians
 */
export function solveKeplerEquation(M, e, tolerance = 1e-10, maxIterations = 100) {
  // Initial guess for eccentric anomaly
  let E = M + e * Math.sin(M) * (1 + e * Math.cos(M));

  for (let i = 0; i < maxIterations; i++) {
    const dE = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    E -= dE;

    if (Math.abs(dE) < tolerance) {
      break;
    }
  }

  return E;
}

/**
 * Calculate the true anomaly from eccentric anomaly
 * @param {number} E - Eccentric anomaly in radians
 * @param {number} e - Eccentricity
 * @returns {number} True anomaly in radians
 */
export function eccentricToTrueAnomaly(E, e) {
  const sinV = Math.sqrt(1 - e * e) * Math.sin(E) / (1 - e * Math.cos(E));
  const cosV = (Math.cos(E) - e) / (1 - e * Math.cos(E));
  return Math.atan2(sinV, cosV);
}

/**
 * Calculate the heliocentric distance at a given true anomaly
 * @param {number} a - Semi-major axis in AU
 * @param {number} e - Eccentricity
 * @param {number} v - True anomaly in radians
 * @returns {number} Distance from Sun in AU
 */
export function calculateHeliocentricDistance(a, e, v) {
  return a * (1 - e * e) / (1 + e * Math.cos(v));
}

/**
 * Calculate 3D heliocentric coordinates from orbital elements
 * @param {Object} elements - Orbital elements
 * @param {number} elements.a - Semi-major axis (AU)
 * @param {number} elements.e - Eccentricity
 * @param {number} elements.i - Inclination (degrees)
 * @param {number} elements.omega - Argument of perihelion (degrees)
 * @param {number} elements.Omega - Longitude of ascending node (degrees)
 * @param {number} elements.M0 - Mean anomaly at epoch (degrees)
 * @param {number} elements.epoch - Epoch as Julian Date
 * @param {number} jd - Julian Date for position calculation
 * @returns {{x: number, y: number, z: number, distance: number, trueAnomaly: number}}
 */
export function calculatePosition(elements, jd) {
  const { a, e, i, omega, Omega, M0, epoch, n } = elements;

  // Convert angles to radians
  const iRad = i * DEG_TO_RAD;
  const omegaRad = omega * DEG_TO_RAD;
  const OmegaRad = Omega * DEG_TO_RAD;

  // Calculate mean motion if not provided (degrees per day)
  const meanMotion = n || (0.9856076686 / Math.pow(a, 1.5));

  // Calculate mean anomaly at the given date
  const daysSinceEpoch = jd - epoch;
  let M = (M0 + meanMotion * daysSinceEpoch) * DEG_TO_RAD;

  // Normalize mean anomaly to [0, 2π]
  M = M % (2 * Math.PI);
  if (M < 0) M += 2 * Math.PI;

  // Solve Kepler's equation for eccentric anomaly
  const E = solveKeplerEquation(M, e);

  // Calculate true anomaly
  const v = eccentricToTrueAnomaly(E, e);

  // Calculate heliocentric distance
  const r = calculateHeliocentricDistance(a, e, v);

  // Calculate position in orbital plane
  const xOrbital = r * Math.cos(v);
  const yOrbital = r * Math.sin(v);

  // Transform to heliocentric ecliptic coordinates
  const cosOmega = Math.cos(OmegaRad);
  const sinOmega = Math.sin(OmegaRad);
  const cosomega = Math.cos(omegaRad);
  const sinomega = Math.sin(omegaRad);
  const cosi = Math.cos(iRad);
  const sini = Math.sin(iRad);

  // Rotation matrix elements
  const Px = cosOmega * cosomega - sinOmega * sinomega * cosi;
  const Qx = -cosOmega * sinomega - sinOmega * cosomega * cosi;
  const Py = sinOmega * cosomega + cosOmega * sinomega * cosi;
  const Qy = -sinOmega * sinomega + cosOmega * cosomega * cosi;
  const Pz = sinomega * sini;
  const Qz = cosomega * sini;

  // Heliocentric ecliptic coordinates
  const x = Px * xOrbital + Qx * yOrbital;
  const y = Py * xOrbital + Qy * yOrbital;
  const z = Pz * xOrbital + Qz * yOrbital;

  return {
    x,
    y,
    z,
    distance: r,
    trueAnomaly: v * RAD_TO_DEG,
    meanAnomaly: M * RAD_TO_DEG
  };
}

/**
 * Calculate orbital period from semi-major axis
 * @param {number} a - Semi-major axis in AU
 * @returns {number} Orbital period in years
 */
export function calculateOrbitalPeriod(a) {
  return Math.pow(a, 1.5);
}

/**
 * Generate points along an orbit for visualization
 * @param {Object} elements - Orbital elements
 * @param {number} numPoints - Number of points to generate
 * @returns {Array<{x: number, y: number, z: number}>}
 */
export function generateOrbitPath(elements, numPoints = 360) {
  const { a, e, i, omega, Omega } = elements;

  const points = [];

  // Convert angles to radians
  const iRad = i * DEG_TO_RAD;
  const omegaRad = omega * DEG_TO_RAD;
  const OmegaRad = Omega * DEG_TO_RAD;

  // Precompute rotation matrix elements
  const cosOmega = Math.cos(OmegaRad);
  const sinOmega = Math.sin(OmegaRad);
  const cosomega = Math.cos(omegaRad);
  const sinomega = Math.sin(omegaRad);
  const cosi = Math.cos(iRad);
  const sini = Math.sin(iRad);

  const Px = cosOmega * cosomega - sinOmega * sinomega * cosi;
  const Qx = -cosOmega * sinomega - sinOmega * cosomega * cosi;
  const Py = sinOmega * cosomega + cosOmega * sinomega * cosi;
  const Qy = -sinOmega * sinomega + cosOmega * cosomega * cosi;
  const Pz = sinomega * sini;
  const Qz = cosomega * sini;

  for (let j = 0; j <= numPoints; j++) {
    const v = (j / numPoints) * 2 * Math.PI;
    const r = calculateHeliocentricDistance(a, e, v);

    const xOrbital = r * Math.cos(v);
    const yOrbital = r * Math.sin(v);

    points.push({
      x: Px * xOrbital + Qx * yOrbital,
      y: Py * xOrbital + Qy * yOrbital,
      z: Pz * xOrbital + Qz * yOrbital
    });
  }

  return points;
}

/**
 * Calculate the distance between two 3D points
 * @param {{x: number, y: number, z: number}} p1
 * @param {{x: number, y: number, z: number}} p2
 * @returns {number}
 */
export function distance3D(p1, p2) {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const dz = p2.z - p1.z;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

/**
 * Earth's orbital elements for reference
 */
export const EARTH_ELEMENTS = {
  name: 'Earth',
  a: 1.00000261,      // Semi-major axis (AU)
  e: 0.01671123,      // Eccentricity
  i: 0.00001531,      // Inclination (degrees)
  omega: 102.93768193, // Longitude of perihelion (node undefined for i~0)
  Omega: 0.0,         // Longitude of ascending node (degrees)
  M0: -2.47311027,    // Mean anomaly at epoch (degrees) = L - varpi
  epoch: J2000,       // Epoch (J2000)
  n: 0.98560028       // Mean motion (degrees/day)
};
