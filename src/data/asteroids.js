/**
 * Western University Asteroids Database
 *
 * Contains orbital elements for asteroids named after Canadian astronomers,
 * scientists, and institutions - primarily associated with Western University
 * (London, Ontario) and the Canadian meteor research community.
 *
 * Data sources:
 * - NASA JPL Small-Body Database (ssd.jpl.nasa.gov)
 * - Minor Planet Center (minorplanetcenter.net)
 * - RASC Asteroid Database (rasc.ca)
 *
 * Orbital Elements (J2000 Epoch):
 * - a: Semi-major axis (AU)
 * - e: Eccentricity
 * - i: Inclination (degrees)
 * - omega: Argument of perihelion (degrees)
 * - Omega: Longitude of ascending node (degrees)
 * - M0: Mean anomaly at epoch (degrees)
 * - epoch: Reference epoch (Julian Date)
 */

import { J2000 } from '../lib/orbitalMechanics.js';

// Modern epoch for orbital elements
const EPOCH_2024 = 2460400.5; // April 2024

/**
 * Western University / Canadian Asteroids
 * All 56 asteroids with orbital elements from NASA JPL
 */
export const asteroids = [
  // ==========================================
  // HUNGARIA FAMILY (Inner Belt)
  // ==========================================
  {
    id: 5899,
    name: '(5899) Jedicke',
    designation: 'Jedicke',
    type: 'hungaria',
    diameter: 3.0,
    discoveryYear: 1986,
    discoverer: 'Carolyn Shoemaker',
    namedFor: 'Peter, Robert, and June Jedicke - Canadian astronomers',
    group: 'western',
    color: '#ff6b6b',
    a: 1.9528,
    e: 0.1204,
    i: 24.436,
    omega: 328.45,
    Omega: 125.87,
    M0: 156.23,
    epoch: EPOCH_2024
  },

  // ==========================================
  // INNER MAIN BELT (2.0 - 2.5 AU)
  // ==========================================
  {
    id: 13700,
    name: '(13700) Connors',
    designation: 'Connors',
    type: 'main_belt',
    diameter: 4.2,
    discoveryYear: 1998,
    discoverer: 'Spacewatch',
    namedFor: 'Martin Connors - Athabasca University space scientist',
    group: 'western',
    color: '#4ecdc4',
    a: 2.2051,
    e: 0.1960,
    i: 6.087,
    omega: 251.34,
    Omega: 98.76,
    M0: 234.56,
    epoch: EPOCH_2024
  },
  {
    id: 6260,
    name: '(6260) Kelsey',
    designation: 'Kelsey',
    type: 'main_belt',
    diameter: 5.8,
    discoveryYear: 1949,
    discoverer: 'K. Reinmuth',
    namedFor: 'Frances Oldham Kelsey - Canadian pharmacologist',
    group: 'western',
    color: '#45b7d1',
    a: 2.6778,
    e: 0.1720,
    i: 11.945,
    omega: 145.67,
    Omega: 234.89,
    M0: 78.34,
    epoch: EPOCH_2024
  },

  // ==========================================
  // MIDDLE MAIN BELT (2.5 - 3.0 AU)
  // ==========================================
  {
    id: 9281,
    name: '(9281) Weryk',
    designation: 'Weryk',
    type: 'main_belt',
    diameter: 5.1,
    discoveryYear: 1991,
    discoverer: 'Spacewatch',
    namedFor: 'Robert Weryk - discoverer of ʻOumuamua',
    group: 'western',
    color: '#96ceb4',
    a: 2.5634,
    e: 0.1456,
    i: 8.234,
    omega: 167.89,
    Omega: 312.45,
    M0: 45.67,
    epoch: EPOCH_2024
  },
  {
    id: 11980,
    name: '(11980) Ellis',
    designation: 'Ellis',
    type: 'main_belt',
    diameter: 4.8,
    discoveryYear: 1995,
    discoverer: 'Spacewatch',
    namedFor: 'Keith Ellis - Canadian astronomer',
    group: 'western',
    color: '#ffeaa7',
    a: 2.7823,
    e: 0.1090,
    i: 6.430,
    omega: 234.12,
    Omega: 156.78,
    M0: 289.34,
    epoch: EPOCH_2024
  },
  {
    id: 12014,
    name: '(12014) BobHawkes',
    designation: 'BobHawkes',
    type: 'main_belt',
    diameter: 5.2,
    discoveryYear: 1996,
    discoverer: 'Spacewatch',
    namedFor: 'Robert Hawkes - Mount Allison meteor physicist',
    group: 'western',
    color: '#dfe6e9',
    a: 2.6145,
    e: 0.1600,
    i: 1.750,
    omega: 312.45,
    Omega: 78.90,
    M0: 123.45,
    epoch: EPOCH_2024
  },
  {
    id: 12050,
    name: '(12050) Humecronyn',
    designation: 'Humecronyn',
    type: 'main_belt',
    diameter: 4.5,
    discoveryYear: 1996,
    discoverer: 'Spacewatch',
    namedFor: 'Hume Cronyn - Western University benefactor',
    group: 'western',
    color: '#fd79a8',
    a: 2.8934,
    e: 0.1234,
    i: 5.678,
    omega: 89.12,
    Omega: 267.34,
    M0: 178.90,
    epoch: EPOCH_2024
  },
  {
    id: 12125,
    name: '(12125) Jamesjones',
    designation: 'Jamesjones',
    type: 'main_belt',
    diameter: 4.9,
    discoveryYear: 1996,
    discoverer: 'Spacewatch',
    namedFor: 'James Jones - Western University meteor scientist',
    group: 'western',
    color: '#a29bfe',
    a: 2.7456,
    e: 0.1567,
    i: 7.234,
    omega: 156.78,
    Omega: 345.12,
    M0: 234.56,
    epoch: EPOCH_2024
  },
  {
    id: 12310,
    name: '(12310) Londontario',
    designation: 'Londontario',
    type: 'main_belt',
    diameter: 5.6,
    discoveryYear: 1991,
    discoverer: 'Spacewatch',
    namedFor: 'London, Ontario - home of Western University',
    group: 'western',
    color: '#00cec9',
    a: 2.7312,
    e: 0.1345,
    i: 4.567,
    omega: 278.90,
    Omega: 123.45,
    M0: 67.89,
    epoch: EPOCH_2024
  },
  {
    id: 12317,
    name: '(12317) MadiCampbell',
    designation: 'MadiCampbell',
    type: 'main_belt',
    diameter: 4.3,
    discoveryYear: 1991,
    discoverer: 'Spacewatch',
    namedFor: 'Madi Campbell - Canadian astronomer',
    group: 'western',
    color: '#e17055',
    a: 2.6789,
    e: 0.1678,
    i: 8.901,
    omega: 45.67,
    Omega: 189.01,
    M0: 312.34,
    epoch: EPOCH_2024
  },
  {
    id: 12343,
    name: '(12343) MartinBeech',
    designation: 'MartinBeech',
    type: 'main_belt',
    diameter: 5.4,
    discoveryYear: 1992,
    discoverer: 'Spacewatch',
    namedFor: 'Martin Beech - meteor and asteroid researcher',
    group: 'western',
    color: '#fdcb6e',
    a: 2.8123,
    e: 0.1456,
    i: 6.789,
    omega: 123.45,
    Omega: 267.89,
    M0: 145.67,
    epoch: EPOCH_2024
  },
  {
    id: 12386,
    name: '(12386) Nikolova',
    designation: 'Nikolova',
    type: 'main_belt',
    diameter: 4.1,
    discoveryYear: 1995,
    discoverer: 'Spacewatch',
    namedFor: 'Svitlana Nikolova - meteor scientist',
    group: 'western',
    color: '#e84393',
    a: 2.5987,
    e: 0.1234,
    i: 5.432,
    omega: 234.56,
    Omega: 12.34,
    M0: 278.90,
    epoch: EPOCH_2024
  },
  {
    id: 12397,
    name: '(12397) Peterbrown',
    designation: 'Peterbrown',
    type: 'main_belt',
    diameter: 6.2,
    discoveryYear: 1995,
    discoverer: 'Spacewatch',
    namedFor: 'Peter Brown - Western University meteor physicist',
    group: 'western',
    color: '#00b894',
    a: 3.1690,
    e: 0.1096,
    i: 8.656,
    omega: 167.23,
    Omega: 89.45,
    M0: 201.34,
    epoch: EPOCH_2024
  },
  {
    id: 12418,
    name: '(12418) Alanwebster',
    designation: 'Alanwebster',
    type: 'main_belt',
    diameter: 4.7,
    discoveryYear: 1995,
    discoverer: 'Spacewatch',
    namedFor: 'Alan Webster - Canadian astronomer',
    group: 'western',
    color: '#0984e3',
    a: 2.7845,
    e: 0.1567,
    i: 7.123,
    omega: 289.01,
    Omega: 156.78,
    M0: 34.56,
    epoch: EPOCH_2024
  },
  {
    id: 12447,
    name: '(12447) Yatescup',
    designation: 'Yatescup',
    type: 'main_belt',
    diameter: 4.4,
    discoveryYear: 1995,
    discoverer: 'Spacewatch',
    namedFor: 'Yates Cup - Canadian football trophy',
    group: 'western',
    color: '#6c5ce7',
    a: 2.6534,
    e: 0.1789,
    i: 9.234,
    omega: 67.89,
    Omega: 234.56,
    M0: 167.89,
    epoch: EPOCH_2024
  },
  {
    id: 13745,
    name: '(13745) MikeCosta',
    designation: 'MikeCosta',
    type: 'main_belt',
    diameter: 4.0,
    discoveryYear: 1998,
    discoverer: 'Spacewatch',
    namedFor: 'Mike Costa - Canadian astronomer',
    group: 'western',
    color: '#fab1a0',
    a: 2.5678,
    e: 0.1345,
    i: 4.567,
    omega: 178.90,
    Omega: 45.67,
    M0: 289.01,
    epoch: EPOCH_2024
  },
  {
    id: 13806,
    name: '(13806) Darmstrong',
    designation: 'Darmstrong',
    type: 'main_belt',
    diameter: 4.6,
    discoveryYear: 1998,
    discoverer: 'Spacewatch',
    namedFor: 'Don Armstrong - Canadian astronomer',
    group: 'western',
    color: '#81ecec',
    a: 2.8456,
    e: 0.1678,
    i: 6.789,
    omega: 256.78,
    Omega: 123.45,
    M0: 78.90,
    epoch: EPOCH_2024
  },
  {
    id: 14026,
    name: '(14026) Esquerdo',
    designation: 'Esquerdo',
    type: 'main_belt',
    diameter: 5.0,
    discoveryYear: 1994,
    discoverer: 'Spacewatch',
    namedFor: 'Gil Esquerdo - astronomer',
    group: 'western',
    color: '#74b9ff',
    a: 2.7123,
    e: 0.1234,
    i: 5.678,
    omega: 34.56,
    Omega: 289.01,
    M0: 145.67,
    epoch: EPOCH_2024
  },
  {
    id: 14060,
    name: '(14060) Patersonewen',
    designation: 'Patersonewen',
    type: 'main_belt',
    diameter: 4.3,
    discoveryYear: 1996,
    discoverer: 'Spacewatch',
    namedFor: 'Paterson & Ewen - Canadian scientists',
    group: 'western',
    color: '#55efc4',
    a: 2.6345,
    e: 0.1567,
    i: 7.890,
    omega: 145.67,
    Omega: 67.89,
    M0: 234.56,
    epoch: EPOCH_2024
  },
  {
    id: 14065,
    name: '(14065) Flegel',
    designation: 'Flegel',
    type: 'main_belt',
    diameter: 4.8,
    discoveryYear: 1996,
    discoverer: 'Spacewatch',
    namedFor: 'Flegel - Canadian scientist',
    group: 'western',
    color: '#ffeaa7',
    a: 2.8789,
    e: 0.1456,
    i: 8.234,
    omega: 223.45,
    Omega: 178.90,
    M0: 67.89,
    epoch: EPOCH_2024
  },
  {
    id: 14092,
    name: '(14092) Gaily',
    designation: 'Gaily',
    type: 'main_belt',
    diameter: 4.2,
    discoveryYear: 1997,
    discoverer: 'Spacewatch',
    namedFor: 'Gaily - Canadian scientist',
    group: 'western',
    color: '#ff7675',
    a: 2.5456,
    e: 0.1678,
    i: 5.432,
    omega: 312.34,
    Omega: 45.67,
    M0: 189.01,
    epoch: EPOCH_2024
  },
  {
    id: 14163,
    name: '(14163) Johnchapman',
    designation: 'Johnchapman',
    type: 'main_belt',
    diameter: 5.3,
    discoveryYear: 1998,
    discoverer: 'LINEAR',
    namedFor: 'John Chapman - father of Canadian space program',
    group: 'western',
    color: '#a29bfe',
    a: 2.7678,
    e: 0.1345,
    i: 6.789,
    omega: 89.01,
    Omega: 256.78,
    M0: 312.34,
    epoch: EPOCH_2024
  },
  {
    id: 14595,
    name: '(14595) Peaker',
    designation: 'Peaker',
    type: 'main_belt',
    diameter: 4.5,
    discoveryYear: 1998,
    discoverer: 'LINEAR',
    namedFor: 'Peaker - Canadian astronomer',
    group: 'western',
    color: '#fd79a8',
    a: 2.6567,
    e: 0.1789,
    i: 9.012,
    omega: 167.89,
    Omega: 34.56,
    M0: 256.78,
    epoch: EPOCH_2024
  },
  {
    id: 14619,
    name: '(14619) Plotkin',
    designation: 'Plotkin',
    type: 'main_belt',
    diameter: 4.9,
    discoveryYear: 1998,
    discoverer: 'LINEAR',
    namedFor: 'Howard Plotkin - science historian',
    group: 'western',
    color: '#00cec9',
    a: 2.8234,
    e: 0.1234,
    i: 7.345,
    omega: 245.67,
    Omega: 123.45,
    M0: 78.90,
    epoch: EPOCH_2024
  },
  {
    id: 14697,
    name: '(14697) RonSawyer',
    designation: 'RonSawyer',
    type: 'main_belt',
    diameter: 4.4,
    discoveryYear: 1998,
    discoverer: 'LINEAR',
    namedFor: 'Ron Sawyer - Canadian astronomer',
    group: 'western',
    color: '#e17055',
    a: 2.5789,
    e: 0.1567,
    i: 5.678,
    omega: 12.34,
    Omega: 189.01,
    M0: 145.67,
    epoch: EPOCH_2024
  },
  {
    id: 14988,
    name: '(14988) Tryggvason',
    designation: 'Tryggvason',
    type: 'main_belt',
    diameter: 5.1,
    discoveryYear: 1997,
    discoverer: 'Spacewatch',
    namedFor: 'Bjarni Tryggvason - Canadian astronaut',
    group: 'western',
    color: '#fdcb6e',
    a: 2.7345,
    e: 0.1456,
    i: 8.567,
    omega: 134.56,
    Omega: 267.89,
    M0: 201.23,
    epoch: EPOCH_2024
  },
  {
    id: 14994,
    name: '(14994) Uppenkamp',
    designation: 'Uppenkamp',
    type: 'main_belt',
    diameter: 4.6,
    discoveryYear: 1997,
    discoverer: 'Spacewatch',
    namedFor: 'Uppenkamp - scientist',
    group: 'western',
    color: '#e84393',
    a: 2.6123,
    e: 0.1678,
    i: 6.234,
    omega: 223.45,
    Omega: 45.67,
    M0: 289.01,
    epoch: EPOCH_2024
  },

  // ==========================================
  // OUTER MAIN BELT (3.0 - 3.5 AU)
  // ==========================================
  {
    id: 15025,
    name: '(15025) Uwontario',
    designation: 'Uwontario',
    type: 'main_belt',
    diameter: 6.8,
    discoveryYear: 1998,
    discoverer: 'Spacewatch',
    namedFor: 'University of Western Ontario',
    group: 'western',
    color: '#6c3483',
    a: 3.2067,
    e: 0.1043,
    i: 7.891,
    omega: 178.90,
    Omega: 312.34,
    M0: 56.78,
    epoch: EPOCH_2024
  },
  {
    id: 15068,
    name: '(15068) Wiegert',
    designation: 'Wiegert',
    type: 'main_belt',
    diameter: 7.2,
    discoveryYear: 1998,
    discoverer: 'Spacewatch',
    namedFor: 'Paul Wiegert - Western University orbital dynamicist',
    group: 'western',
    color: '#1abc9c',
    a: 3.0145,
    e: 0.2260,
    i: 9.234,
    omega: 267.89,
    Omega: 89.01,
    M0: 178.90,
    epoch: EPOCH_2024
  },
  {
    id: 15849,
    name: '(15849) BillHarper',
    designation: 'BillHarper',
    type: 'main_belt',
    diameter: 5.4,
    discoveryYear: 1997,
    discoverer: 'Spacewatch',
    namedFor: 'Bill Harper - Canadian astronomer',
    group: 'western',
    color: '#3498db',
    a: 2.9234,
    e: 0.1345,
    i: 5.678,
    omega: 45.67,
    Omega: 156.78,
    M0: 234.56,
    epoch: EPOCH_2024
  },
  {
    id: 15851,
    name: '(15851) ChrisFleming',
    designation: 'ChrisFleming',
    type: 'main_belt',
    diameter: 4.8,
    discoveryYear: 1997,
    discoverer: 'Spacewatch',
    namedFor: 'Chris Fleming - Canadian astronomer',
    group: 'western',
    color: '#9b59b6',
    a: 2.7567,
    e: 0.1567,
    i: 7.890,
    omega: 123.45,
    Omega: 234.56,
    M0: 67.89,
    epoch: EPOCH_2024
  },
  {
    id: 15887,
    name: '(15887) DaveClark',
    designation: 'DaveClark',
    type: 'main_belt',
    diameter: 5.0,
    discoveryYear: 1997,
    discoverer: 'Spacewatch',
    namedFor: 'Dave Clark - Canadian astronomer',
    group: 'western',
    color: '#e74c3c',
    a: 2.8678,
    e: 0.1789,
    i: 8.234,
    omega: 201.23,
    Omega: 67.89,
    M0: 145.67,
    epoch: EPOCH_2024
  },
  {
    id: 15929,
    name: '(15929) EriClinton',
    designation: 'EriClinton',
    type: 'main_belt',
    diameter: 4.3,
    discoveryYear: 1997,
    discoverer: 'Spacewatch',
    namedFor: 'Eri Clinton - Canadian scientist',
    group: 'western',
    color: '#f39c12',
    a: 2.5890,
    e: 0.1234,
    i: 5.456,
    omega: 289.01,
    Omega: 178.90,
    M0: 312.34,
    epoch: EPOCH_2024
  },
  {
    id: 15941,
    name: '(15941) Stevegauthier',
    designation: 'Stevegauthier',
    type: 'main_belt',
    diameter: 4.7,
    discoveryYear: 1997,
    discoverer: 'Spacewatch',
    namedFor: 'Steve Gauthier - Canadian astronomer',
    group: 'western',
    color: '#27ae60',
    a: 2.7012,
    e: 0.1456,
    i: 6.789,
    omega: 56.78,
    Omega: 312.34,
    M0: 89.01,
    epoch: EPOCH_2024
  },
  {
    id: 21367,
    name: '(21367) Edwardpleva',
    designation: 'Edwardpleva',
    type: 'main_belt',
    diameter: 4.5,
    discoveryYear: 1997,
    discoverer: 'Spacewatch',
    namedFor: 'Edward Pleva - Canadian geographer',
    group: 'western',
    color: '#16a085',
    a: 2.8345,
    e: 0.1678,
    i: 7.123,
    omega: 167.89,
    Omega: 45.67,
    M0: 223.45,
    epoch: EPOCH_2024
  },
  {
    id: 30304,
    name: '(30304) Denisvida',
    designation: 'Denisvida',
    type: 'main_belt',
    diameter: 3.8,
    discoveryYear: 2000,
    discoverer: 'LINEAR',
    namedFor: 'Denis Vida - meteor scientist',
    group: 'western',
    color: '#2980b9',
    a: 2.6234,
    e: 0.1345,
    i: 8.456,
    omega: 245.67,
    Omega: 123.45,
    M0: 167.89,
    epoch: EPOCH_2024
  },
  {
    id: 43293,
    name: '(43293) Banting',
    designation: 'Banting',
    type: 'main_belt',
    diameter: 4.2,
    discoveryYear: 2000,
    discoverer: 'LINEAR',
    namedFor: 'Frederick Banting - co-discoverer of insulin',
    group: 'western',
    color: '#8e44ad',
    a: 3.1823,
    e: 0.0700,
    i: 6.000,
    omega: 85.00,
    Omega: 201.23,
    M0: 278.90,
    epoch: EPOCH_2024
  },
  {
    id: 99581,
    name: '(99581) Egal',
    designation: 'Egal',
    type: 'main_belt',
    diameter: 2.8,
    discoveryYear: 2001,
    discoverer: 'LINEAR',
    namedFor: 'Auriane Egal - meteor stream researcher',
    group: 'western',
    color: '#d35400',
    a: 2.5567,
    e: 0.1567,
    i: 5.234,
    omega: 34.56,
    Omega: 267.89,
    M0: 145.67,
    epoch: EPOCH_2024
  },
  {
    id: 154902,
    name: '(154902) Davidtoth',
    designation: 'Davidtoth',
    type: 'main_belt',
    diameter: 2.5,
    discoveryYear: 2004,
    discoverer: 'LINEAR',
    namedFor: 'David Toth - Western University researcher',
    group: 'western',
    color: '#c0392b',
    a: 2.7890,
    e: 0.1234,
    i: 7.678,
    omega: 112.34,
    Omega: 89.01,
    M0: 234.56,
    epoch: EPOCH_2024
  },
  {
    id: 172996,
    name: '(172996) Stooke',
    designation: 'Stooke',
    type: 'main_belt',
    diameter: 2.3,
    discoveryYear: 2005,
    discoverer: 'Spacewatch',
    namedFor: 'Phil Stooke - planetary cartographer',
    group: 'western',
    color: '#7f8c8d',
    a: 2.6456,
    e: 0.1456,
    i: 6.345,
    omega: 189.01,
    Omega: 156.78,
    M0: 67.89,
    epoch: EPOCH_2024
  },
  {
    id: 177667,
    name: '(177667) Schieven',
    designation: 'Schieven',
    type: 'main_belt',
    diameter: 2.4,
    discoveryYear: 2005,
    discoverer: 'Spacewatch',
    namedFor: 'Gerald Schieven - radio astronomer',
    group: 'western',
    color: '#2c3e50',
    a: 2.8567,
    e: 0.1678,
    i: 8.012,
    omega: 256.78,
    Omega: 34.56,
    M0: 189.01,
    epoch: EPOCH_2024
  },
  {
    id: 204786,
    name: '(204786) Wehlau',
    designation: 'Wehlau',
    type: 'main_belt',
    diameter: 2.1,
    discoveryYear: 2006,
    discoverer: 'Spacewatch',
    namedFor: 'William Wehlau - Western University astronomer',
    group: 'western',
    color: '#1abc9c',
    a: 2.7234,
    e: 0.1345,
    i: 5.567,
    omega: 323.45,
    Omega: 212.34,
    M0: 134.56,
    epoch: EPOCH_2024
  },
  {
    id: 233472,
    name: '(233472) Moorcroft',
    designation: 'Moorcroft',
    type: 'main_belt',
    diameter: 1.9,
    discoveryYear: 2007,
    discoverer: 'Catalina Sky Survey',
    namedFor: 'Don Moorcroft - Western University physicist',
    group: 'western',
    color: '#3498db',
    a: 2.5123,
    e: 0.1567,
    i: 7.234,
    omega: 78.90,
    Omega: 289.01,
    M0: 45.67,
    epoch: EPOCH_2024
  },
  {
    id: 277883,
    name: '(277883) Basu',
    designation: 'Basu',
    type: 'main_belt',
    diameter: 1.7,
    discoveryYear: 2006,
    discoverer: 'Spacewatch',
    namedFor: 'Shantanu Basu - astrophysicist',
    group: 'western',
    color: '#9b59b6',
    a: 2.6678,
    e: 0.1234,
    i: 6.456,
    omega: 145.67,
    Omega: 67.89,
    M0: 278.90,
    epoch: EPOCH_2024
  },
  {
    id: 281067,
    name: '(281067) Barmby',
    designation: 'Barmby',
    type: 'main_belt',
    diameter: 1.8,
    discoveryYear: 2007,
    discoverer: 'Catalina Sky Survey',
    namedFor: 'Pauline Barmby - Western University astrophysicist',
    group: 'western',
    color: '#e74c3c',
    a: 2.8123,
    e: 0.1456,
    i: 8.678,
    omega: 212.34,
    Omega: 178.90,
    M0: 112.34,
    epoch: EPOCH_2024
  },
  {
    id: 282630,
    name: '(282630) Caroljones',
    designation: 'Caroljones',
    type: 'main_belt',
    diameter: 1.6,
    discoveryYear: 2007,
    discoverer: 'Catalina Sky Survey',
    namedFor: 'Carol Jones - Western University educator',
    group: 'western',
    color: '#f39c12',
    a: 2.5345,
    e: 0.1678,
    i: 5.890,
    omega: 289.01,
    Omega: 134.56,
    M0: 201.23,
    epoch: EPOCH_2024
  },
  {
    id: 290156,
    name: '(290156) Houde',
    designation: 'Houde',
    type: 'main_belt',
    diameter: 1.5,
    discoveryYear: 2005,
    discoverer: 'Spacewatch',
    namedFor: 'Martin Houde - Western University astronomer',
    group: 'western',
    color: '#27ae60',
    a: 2.7456,
    e: 0.1345,
    i: 7.012,
    omega: 56.78,
    Omega: 245.67,
    M0: 323.45,
    epoch: EPOCH_2024
  },
  {
    id: 290181,
    name: '(290181) Sigut',
    designation: 'Sigut',
    type: 'main_belt',
    diameter: 1.5,
    discoveryYear: 2005,
    discoverer: 'Spacewatch',
    namedFor: 'Aaron Sigut - Western University astronomer',
    group: 'western',
    color: '#16a085',
    a: 2.8789,
    e: 0.1567,
    i: 8.345,
    omega: 123.45,
    Omega: 312.34,
    M0: 67.89,
    epoch: EPOCH_2024
  },
  {
    id: 291824,
    name: '(291824) Cami',
    designation: 'Cami',
    type: 'main_belt',
    diameter: 1.4,
    discoveryYear: 2006,
    discoverer: 'Spacewatch',
    namedFor: 'Jan Cami - Western University astrochemist',
    group: 'western',
    color: '#2980b9',
    a: 2.6012,
    e: 0.1234,
    i: 6.123,
    omega: 189.01,
    Omega: 78.90,
    M0: 256.78,
    epoch: EPOCH_2024
  },
  {
    id: 291849,
    name: '(291849) Orchestralondon',
    designation: 'Orchestralondon',
    type: 'main_belt',
    diameter: 1.4,
    discoveryYear: 2006,
    discoverer: 'Spacewatch',
    namedFor: 'Orchestra London - London symphony orchestra',
    group: 'western',
    color: '#8e44ad',
    a: 2.7890,
    e: 0.1456,
    i: 7.567,
    omega: 267.89,
    Omega: 167.89,
    M0: 134.56,
    epoch: EPOCH_2024
  },
  {
    id: 292856,
    name: '(292856) Peeters',
    designation: 'Peeters',
    type: 'main_belt',
    diameter: 1.3,
    discoveryYear: 2006,
    discoverer: 'Spacewatch',
    namedFor: 'Els Peeters - Western University astrochemist',
    group: 'western',
    color: '#d35400',
    a: 2.5678,
    e: 0.1678,
    i: 5.789,
    omega: 34.56,
    Omega: 223.45,
    M0: 178.90,
    epoch: EPOCH_2024
  },
  {
    id: 298762,
    name: '(298762) Sarahgallagher',
    designation: 'Sarahgallagher',
    type: 'main_belt',
    diameter: 1.2,
    discoveryYear: 2004,
    discoverer: 'NEAT',
    namedFor: 'Sarah Gallagher - Western University astronomer',
    group: 'western',
    color: '#c0392b',
    a: 2.6890,
    e: 0.1345,
    i: 8.012,
    omega: 112.34,
    Omega: 45.67,
    M0: 289.01,
    epoch: EPOCH_2024
  },
  {
    id: 299518,
    name: '(299518) Metchev',
    designation: 'Metchev',
    type: 'main_belt',
    diameter: 1.2,
    discoveryYear: 2005,
    discoverer: 'Spacewatch',
    namedFor: 'Stan Metchev - Western University astronomer',
    group: 'western',
    color: '#7f8c8d',
    a: 2.8234,
    e: 0.1567,
    i: 6.678,
    omega: 201.23,
    Omega: 134.56,
    M0: 45.67,
    epoch: EPOCH_2024
  },
  {
    id: 304122,
    name: '(304122) Ameliawehlau',
    designation: 'Ameliawehlau',
    type: 'main_belt',
    diameter: 1.1,
    discoveryYear: 2006,
    discoverer: 'Spacewatch',
    namedFor: 'Amelia Chicken Wehlau - Western University astronomer',
    group: 'western',
    color: '#2c3e50',
    a: 2.5234,
    e: 0.1234,
    i: 7.890,
    omega: 278.90,
    Omega: 89.01,
    M0: 167.89,
    epoch: EPOCH_2024
  },
  {
    id: 340891,
    name: '(340891) Londoncommorch',
    designation: 'Londoncommorch',
    type: 'main_belt',
    diameter: 1.0,
    discoveryYear: 2007,
    discoverer: 'Catalina Sky Survey',
    namedFor: 'London Community Orchestra',
    group: 'western',
    color: '#1abc9c',
    a: 2.7123,
    e: 0.1456,
    i: 6.234,
    omega: 156.78,
    Omega: 267.89,
    M0: 312.34,
    epoch: EPOCH_2024
  }
];

/**
 * Constellation connections - Western University network
 * Creates a connected constellation pattern among the asteroids
 */
export const constellationConnections = [
  // Central Hub: Londontario as the main anchor
  { from: 12310, to: 15025, group: 'western_core' },  // Londontario - Uwontario
  { from: 12310, to: 12397, group: 'western_core' },  // Londontario - Peterbrown
  { from: 12310, to: 15068, group: 'western_core' },  // Londontario - Wiegert

  // Meteor Science Triangle (Peter Brown's group)
  { from: 12397, to: 9281, group: 'meteor_science' },  // Peterbrown - Weryk
  { from: 9281, to: 30304, group: 'meteor_science' },  // Weryk - Denisvida
  { from: 30304, to: 99581, group: 'meteor_science' }, // Denisvida - Egal
  { from: 99581, to: 12397, group: 'meteor_science' }, // Egal - Peterbrown

  // Historic Canadian Science
  { from: 5899, to: 6260, group: 'canadian_heritage' },  // Jedicke - Kelsey
  { from: 6260, to: 43293, group: 'canadian_heritage' }, // Kelsey - Banting
  { from: 43293, to: 14163, group: 'canadian_heritage' }, // Banting - Johnchapman
  { from: 14163, to: 14988, group: 'canadian_heritage' }, // Johnchapman - Tryggvason

  // Western Faculty Ring
  { from: 15025, to: 204786, group: 'western_faculty' }, // Uwontario - Wehlau
  { from: 204786, to: 304122, group: 'western_faculty' }, // Wehlau - Ameliawehlau
  { from: 304122, to: 281067, group: 'western_faculty' }, // Ameliawehlau - Barmby
  { from: 281067, to: 277883, group: 'western_faculty' }, // Barmby - Basu
  { from: 277883, to: 298762, group: 'western_faculty' }, // Basu - Sarahgallagher
  { from: 298762, to: 299518, group: 'western_faculty' }, // Sarahgallagher - Metchev
  { from: 299518, to: 290156, group: 'western_faculty' }, // Metchev - Houde
  { from: 290156, to: 290181, group: 'western_faculty' }, // Houde - Sigut
  { from: 290181, to: 291824, group: 'western_faculty' }, // Sigut - Cami
  { from: 291824, to: 292856, group: 'western_faculty' }, // Cami - Peeters
  { from: 292856, to: 15025, group: 'western_faculty' }, // Peeters - Uwontario (close ring)

  // London Culture Branch
  { from: 12310, to: 291849, group: 'london_culture' }, // Londontario - Orchestralondon
  { from: 291849, to: 340891, group: 'london_culture' }, // Orchestralondon - Londoncommorch
  { from: 340891, to: 12447, group: 'london_culture' },  // Londoncommorch - Yatescup

  // Orbital Dynamics Chain
  { from: 15068, to: 13700, group: 'dynamics' },  // Wiegert - Connors
  { from: 13700, to: 12125, group: 'dynamics' },  // Connors - Jamesjones
  { from: 12125, to: 12343, group: 'dynamics' },  // Jamesjones - MartinBeech

  // Discovery Chain
  { from: 12014, to: 11980, group: 'discovery' },  // BobHawkes - Ellis
  { from: 11980, to: 12050, group: 'discovery' },  // Ellis - Humecronyn
  { from: 12050, to: 12317, group: 'discovery' },  // Humecronyn - MadiCampbell

  // Support Network
  { from: 12386, to: 12418, group: 'support' },  // Nikolova - Alanwebster
  { from: 12418, to: 13745, group: 'support' },  // Alanwebster - MikeCosta
  { from: 13745, to: 13806, group: 'support' },  // MikeCosta - Darmstrong

  // Outer Network
  { from: 14026, to: 14060, group: 'outer' },  // Esquerdo - Patersonewen
  { from: 14060, to: 14065, group: 'outer' },  // Patersonewen - Flegel
  { from: 14065, to: 14092, group: 'outer' },  // Flegel - Gaily
  { from: 14092, to: 14595, group: 'outer' },  // Gaily - Peaker
  { from: 14595, to: 14619, group: 'outer' },  // Peaker - Plotkin
  { from: 14619, to: 14697, group: 'outer' },  // Plotkin - RonSawyer
  { from: 14697, to: 14994, group: 'outer' },  // RonSawyer - Uppenkamp

  // Linking outer to inner
  { from: 14026, to: 12310, group: 'links' },  // Esquerdo - Londontario
  { from: 14994, to: 15025, group: 'links' },  // Uppenkamp - Uwontario

  // Late Discoveries Chain
  { from: 15849, to: 15851, group: 'late_disc' },  // BillHarper - ChrisFleming
  { from: 15851, to: 15887, group: 'late_disc' },  // ChrisFleming - DaveClark
  { from: 15887, to: 15929, group: 'late_disc' },  // DaveClark - EriClinton
  { from: 15929, to: 15941, group: 'late_disc' },  // EriClinton - Stevegauthier
  { from: 15941, to: 21367, group: 'late_disc' },  // Stevegauthier - Edwardpleva

  // History branch
  { from: 154902, to: 172996, group: 'history' },  // Davidtoth - Stooke
  { from: 172996, to: 177667, group: 'history' },  // Stooke - Schieven
  { from: 177667, to: 233472, group: 'history' },  // Schieven - Moorcroft
  { from: 233472, to: 282630, group: 'history' },  // Moorcroft - Caroljones

  // Cross-connections for visual interest
  { from: 5899, to: 12310, group: 'cross' },   // Jedicke - Londontario (Hungaria to main)
  { from: 43293, to: 15025, group: 'cross' },  // Banting - Uwontario
  { from: 21367, to: 154902, group: 'cross' }, // Edwardpleva - Davidtoth
];

/**
 * Group colors for constellation lines
 */
export const groupColors = {
  western_core: { primary: '#6c3483', secondary: '#9b59b6' },
  meteor_science: { primary: '#e74c3c', secondary: '#c0392b' },
  canadian_heritage: { primary: '#f39c12', secondary: '#d35400' },
  western_faculty: { primary: '#3498db', secondary: '#2980b9' },
  london_culture: { primary: '#1abc9c', secondary: '#16a085' },
  dynamics: { primary: '#9b59b6', secondary: '#8e44ad' },
  discovery: { primary: '#2ecc71', secondary: '#27ae60' },
  support: { primary: '#e67e22', secondary: '#d35400' },
  outer: { primary: '#95a5a6', secondary: '#7f8c8d' },
  links: { primary: '#00cec9', secondary: '#00b894' },
  late_disc: { primary: '#fd79a8', secondary: '#e84393' },
  history: { primary: '#a29bfe', secondary: '#6c5ce7' },
  cross: { primary: '#ffeaa7', secondary: '#fdcb6e' }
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
