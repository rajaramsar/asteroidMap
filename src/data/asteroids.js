/**
 * Western University / London, Ontario Asteroids Database
 *
 * 55 asteroids named for people, places and institutions connected to
 * London, Ontario and Western University, compiled with Peter Jedicke's
 * RASC "Asteroids with a Canadian Connection" project.
 *
 * Orbital elements are real osculating elements from:
 *  - Minor Planet Center MPCORB database (epoch JD 2457400.5 = 2016 Jan 13)
 *  - Lowell Observatory astorb database (epoch JD 2456500.5 = 2013 Jul 27)
 *  - JPL Small-Body Database (epoch JD 2461000.5 = 2025 Nov 21)
 * Each entry carries its own epoch; positions for any date are computed by
 * two-body Keplerian propagation from that epoch. Long extrapolations ignore
 * planetary perturbations, so positions drift by a small fraction of a degree
 * per decade away from the epoch.
 *
 * Diameters are ESTIMATES from absolute magnitude H assuming geometric
 * albedo 0.10 (0.4 for the E-type Hungaria Jedicke): D = 1329/sqrt(p) * 10^(-H/5).
 *
 * Element definitions:
 * - a: Semi-major axis (AU)
 * - e: Eccentricity
 * - i: Inclination (degrees, J2000 ecliptic)
 * - omega: Argument of perihelion (degrees)
 * - Omega: Longitude of ascending node (degrees)
 * - M0: Mean anomaly at epoch (degrees)
 * - epoch: Epoch of osculation (Julian Date)
 * - H: Absolute magnitude
 */

// Epochs of osculation for the element sets used below
export const EPOCH_MPC_2016 = 2457400.5;   // 2016 Jan 13 (MPCORB)
export const EPOCH_ASTORB_2013 = 2456500.5; // 2013 Jul 27 (Lowell astorb)
export const EPOCH_JPL_2025 = 2461000.5;    // 2025 Nov 21 (JPL SBDB)

export const asteroids = [
  {
    id: 5899,
    name: '(5899) Jedicke',
    designation: 'Jedicke',
    provisional: '1986 AH',
    type: 'hungaria',
    H: 14.1,
    diameter: 3.2, // km, estimated from H
    discoveryYear: 1986,
    discoverer: 'C. Shoemaker (Palomar)',
    group: 'western',
    color: '#4ecdc4',
    a: 1.9287739,
    e: 0.1167953,
    i: 24.00757,
    omega: 263.74948,
    Omega: 125.35047,
    M0: 153.58116,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 6260,
    name: '(6260) Kelsey',
    designation: 'Kelsey',
    provisional: '1949 PN',
    type: 'middle_belt',
    H: 12.1,
    diameter: 16, // km, estimated from H
    discoveryYear: 1949,
    discoverer: 'K. Reinmuth (Heidelberg)',
    group: 'western',
    color: '#4ecdc4',
    a: 2.6763341,
    e: 0.1734528,
    i: 11.94288,
    omega: 7.28304,
    Omega: 325.665,
    M0: 54.13932,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 9281,
    name: '(9281) Weryk',
    designation: 'Weryk',
    provisional: '1981 EJ15',
    type: 'inner_belt',
    H: 14.5,
    diameter: 5.3, // km, estimated from H
    discoveryYear: 1981,
    discoverer: 'S. J. Bus (Siding Spring)',
    group: 'western',
    color: '#4ecdc4',
    a: 2.4497901,
    e: 0.1714641,
    i: 2.19629,
    omega: 137.31424,
    Omega: 272.07964,
    M0: 146.56112,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 11980,
    name: '(11980) Ellis',
    designation: 'Ellis',
    provisional: '1995 SP8',
    type: 'inner_belt',
    H: 14.9,
    diameter: 4.4, // km, estimated from H
    discoveryYear: 1995,
    group: 'western',
    color: '#4ecdc4',
    a: 2.461084,
    e: 0.10794,
    i: 6.43486,
    omega: 91.61353,
    Omega: 172.65411,
    M0: 170.22572,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 12014,
    name: '(12014) BobHawkes',
    designation: 'BobHawkes',
    provisional: '1996 VX15',
    type: 'inner_belt',
    H: 13.8,
    diameter: 7.3, // km, estimated from H
    discoveryYear: 1996,
    group: 'western',
    color: '#4ecdc4',
    a: 2.3895315,
    e: 0.1582446,
    i: 1.74543,
    omega: 357.71266,
    Omega: 202.71124,
    M0: 286.37902,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 12050,
    name: '(12050) Humecronyn',
    designation: 'Humecronyn',
    provisional: '1997 HE14',
    type: 'outer_belt',
    H: 13.1,
    diameter: 10, // km, estimated from H
    discoveryYear: 1997,
    discoverer: 'Spacewatch (Kitt Peak)',
    group: 'western',
    color: '#4ecdc4',
    a: 2.9133191,
    e: 0.0856755,
    i: 1.23284,
    omega: 54.63825,
    Omega: 313.2868,
    M0: 103.79949,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 12125,
    name: '(12125) Jamesjones',
    designation: 'Jamesjones',
    provisional: '1999 RS4',
    type: 'outer_belt',
    H: 13.5,
    diameter: 8.4, // km, estimated from H
    discoveryYear: 1999,
    group: 'western',
    color: '#4ecdc4',
    a: 3.0997799,
    e: 0.194883,
    i: 0.21572,
    omega: 234.20491,
    Omega: 71.77079,
    M0: 23.95608,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 12310,
    name: '(12310) Londontario',
    designation: 'Londontario',
    provisional: '1992 DE4',
    type: 'middle_belt',
    H: 14.2,
    diameter: 6.1, // km, estimated from H
    discoveryYear: 1992,
    discoverer: 'Spacewatch (Kitt Peak)',
    group: 'western',
    color: '#4ecdc4',
    a: 2.7322205,
    e: 0.1874143,
    i: 1.70263,
    omega: 225.89383,
    Omega: 141.35024,
    M0: 244.39455,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 12317,
    name: '(12317) MadiCampbell',
    designation: 'MadiCampbell',
    provisional: '1992 HH1',
    type: 'middle_belt',
    H: 13.4,
    diameter: 8.8, // km, estimated from H
    discoveryYear: 1992,
    group: 'western',
    color: '#4ecdc4',
    a: 2.7892757,
    e: 0.0637199,
    i: 3.77873,
    omega: 202.62292,
    Omega: 213.90702,
    M0: 189.37065,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 12343,
    name: '(12343) MartinBeech',
    designation: 'MartinBeech',
    provisional: '1993 DT1',
    type: 'middle_belt',
    H: 15.2,
    diameter: 3.8, // km, estimated from H
    discoveryYear: 1993,
    group: 'western',
    color: '#4ecdc4',
    a: 2.5929166,
    e: 0.2461061,
    i: 3.19382,
    omega: 57.10746,
    Omega: 199.6302,
    M0: 87.82611,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 12386,
    name: '(12386) Nikolova',
    designation: 'Nikolova',
    provisional: '1994 UK5',
    type: 'outer_belt',
    H: 13.9,
    diameter: 7.0, // km, estimated from H
    discoveryYear: 1994,
    group: 'western',
    color: '#4ecdc4',
    a: 2.8403477,
    e: 0.1468366,
    i: 3.13188,
    omega: 2.34194,
    Omega: 53.38148,
    M0: 133.8778,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 12397,
    name: '(12397) Peterbrown',
    designation: 'Peterbrown',
    provisional: '1995 FV14',
    type: 'outer_belt',
    H: 12.8,
    diameter: 12, // km, estimated from H
    discoveryYear: 1995,
    group: 'western',
    color: '#4ecdc4',
    a: 3.1681979,
    e: 0.1099006,
    i: 8.65774,
    omega: 136.10478,
    Omega: 35.45862,
    M0: 260.14591,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 12431,
    name: '(12431) Webster',
    designation: 'Webster',
    provisional: '1995 YY10',
    type: 'middle_belt',
    H: 14.0,
    diameter: 6.7, // km, estimated from H
    discoveryYear: 1995,
    discoverer: 'Spacewatch (Kitt Peak)',
    namedFor: 'Alan Reginald Webster - meteor radar scientist, University of Western Ontario',
    group: 'western',
    color: '#4ecdc4',
    a: 2.5551024,
    e: 0.0838135,
    i: 15.64456,
    omega: 285.15571,
    Omega: 117.9995,
    M0: 29.92036,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 12447,
    name: '(12447) Yatescup',
    designation: 'Yatescup',
    provisional: '1996 XA12',
    type: 'inner_belt',
    H: 14.3,
    diameter: 5.8, // km, estimated from H
    discoveryYear: 1996,
    discoverer: 'Spacewatch (Kitt Peak)',
    group: 'western',
    color: '#4ecdc4',
    a: 2.1634671,
    e: 0.2090834,
    i: 5.40358,
    omega: 192.69582,
    Omega: 86.5011,
    M0: 191.51337,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 13700,
    name: '(13700) Connors',
    designation: 'Connors',
    provisional: '1998 MM36',
    type: 'inner_belt',
    H: 15.0,
    diameter: 4.2, // km, estimated from H
    discoveryYear: 1998,
    group: 'western',
    color: '#4ecdc4',
    a: 2.2044207,
    e: 0.1967132,
    i: 6.0945,
    omega: 31.25603,
    Omega: 308.03898,
    M0: 98.78208,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 13745,
    name: '(13745) MikeCosta',
    designation: 'MikeCosta',
    provisional: '1998 SL42',
    type: 'middle_belt',
    H: 14.4,
    diameter: 5.5, // km, estimated from H
    discoveryYear: 1998,
    group: 'western',
    color: '#4ecdc4',
    a: 2.6002182,
    e: 0.0814112,
    i: 1.153,
    omega: 62.7091,
    Omega: 332.02575,
    M0: 16.46243,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 13806,
    name: '(13806) Darmstrong',
    designation: 'Darmstrong',
    provisional: '1998 XM6',
    type: 'outer_belt',
    H: 14.2,
    diameter: 6.1, // km, estimated from H
    discoveryYear: 1998,
    group: 'western',
    color: '#4ecdc4',
    a: 2.9370079,
    e: 0.0799973,
    i: 3.06535,
    omega: 183.34594,
    Omega: 113.76026,
    M0: 261.74205,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 14026,
    name: '(14026) Esquerdo',
    designation: 'Esquerdo',
    provisional: '1994 ST7',
    type: 'inner_belt',
    H: 15.2,
    diameter: 3.8, // km, estimated from H
    discoveryYear: 1994,
    group: 'western',
    color: '#4ecdc4',
    a: 2.3607256,
    e: 0.1602259,
    i: 2.63807,
    omega: 129.01173,
    Omega: 158.25615,
    M0: 16.13842,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 14060,
    name: '(14060) Patersonewen',
    designation: 'Patersonewen',
    provisional: '1996 BM5',
    type: 'inner_belt',
    H: 14.1,
    diameter: 6.4, // km, estimated from H
    discoveryYear: 1996,
    group: 'western',
    color: '#4ecdc4',
    a: 2.3780849,
    e: 0.0596011,
    i: 3.41129,
    omega: 277.37949,
    Omega: 357.13741,
    M0: 13.26839,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 14065,
    name: '(14065) Flegel',
    designation: 'Flegel',
    provisional: '1996 EY5',
    type: 'middle_belt',
    H: 15.4,
    diameter: 3.5, // km, estimated from H
    discoveryYear: 1996,
    group: 'western',
    color: '#4ecdc4',
    a: 2.5792247,
    e: 0.1574782,
    i: 2.22466,
    omega: 40.11164,
    Omega: 20.45804,
    M0: 18.27411,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 14092,
    name: '(14092) Gaily',
    designation: 'Gaily',
    provisional: '1997 MC8',
    type: 'middle_belt',
    H: 15.0,
    diameter: 4.2, // km, estimated from H
    discoveryYear: 1997,
    group: 'western',
    color: '#4ecdc4',
    a: 2.704218,
    e: 0.0373373,
    i: 1.31602,
    omega: 42.09446,
    Omega: 223.39752,
    M0: 98.33424,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 14163,
    name: '(14163) Johnchapman',
    designation: 'Johnchapman',
    provisional: '1998 TY20',
    type: 'outer_belt',
    H: 14.7,
    diameter: 4.8, // km, estimated from H
    discoveryYear: 1998,
    group: 'western',
    color: '#4ecdc4',
    a: 2.8767077,
    e: 0.0756448,
    i: 0.79516,
    omega: 146.65943,
    Omega: 294.47694,
    M0: 146.22159,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 14595,
    name: '(14595) Peaker',
    designation: 'Peaker',
    provisional: '1998 SW32',
    type: 'middle_belt',
    H: 14.8,
    diameter: 4.6, // km, estimated from H
    discoveryYear: 1998,
    group: 'western',
    color: '#4ecdc4',
    a: 2.5632492,
    e: 0.2327806,
    i: 4.81491,
    omega: 82.5345,
    Omega: 5.29771,
    M0: 15.20505,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 14619,
    name: '(14619) Plotkin',
    designation: 'Plotkin',
    provisional: '1998 UF9',
    type: 'inner_belt',
    H: 15.8,
    diameter: 2.9, // km, estimated from H
    discoveryYear: 1998,
    group: 'western',
    color: '#4ecdc4',
    a: 2.2379438,
    e: 0.0804005,
    i: 4.70849,
    omega: 162.18081,
    Omega: 5.66601,
    M0: 258.46251,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 14697,
    name: '(14697) RonSawyer',
    designation: 'RonSawyer',
    provisional: '2000 AO214',
    type: 'inner_belt',
    H: 15.5,
    diameter: 3.3, // km, estimated from H
    discoveryYear: 2000,
    group: 'western',
    color: '#4ecdc4',
    a: 2.2106765,
    e: 0.125774,
    i: 0.51107,
    omega: 76.0464,
    Omega: 250.80593,
    M0: 105.16174,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 14988,
    name: '(14988) Tryggvason',
    designation: 'Tryggvason',
    provisional: '1997 UA7',
    type: 'outer_belt',
    H: 13.4,
    diameter: 8.8, // km, estimated from H
    discoveryYear: 1997,
    group: 'western',
    color: '#4ecdc4',
    a: 3.0146088,
    e: 0.3408633,
    i: 8.41257,
    omega: 319.07786,
    Omega: 52.19329,
    M0: 183.25345,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 14994,
    name: '(14994) Uppenkamp',
    designation: 'Uppenkamp',
    provisional: '1997 UW18',
    type: 'cybele',
    H: 12.5,
    diameter: 13, // km, estimated from H
    discoveryYear: 1997,
    group: 'western',
    color: '#4ecdc4',
    a: 3.3997034,
    e: 0.0230936,
    i: 9.21107,
    omega: 104.40559,
    Omega: 62.40703,
    M0: 207.37485,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 15025,
    name: '(15025) Uwontario',
    designation: 'Uwontario',
    provisional: '1998 TX28',
    type: 'outer_belt',
    H: 13.8,
    diameter: 7.3, // km, estimated from H
    discoveryYear: 1998,
    group: 'western',
    color: '#4ecdc4',
    a: 3.2001012,
    e: 0.1030348,
    i: 7.31348,
    omega: 67.94962,
    Omega: 31.6417,
    M0: 308.66239,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 15068,
    name: '(15068) Wiegert',
    designation: 'Wiegert',
    provisional: '1999 AJ20',
    type: 'hilda',
    H: 14.0,
    diameter: 6.7, // km, estimated from H
    discoveryYear: 1999,
    group: 'western',
    color: '#4ecdc4',
    a: 3.9826837,
    e: 0.2223049,
    i: 1.74352,
    omega: 93.55472,
    Omega: 346.91178,
    M0: 87.65535,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 15849,
    name: '(15849) BillHarper',
    designation: 'BillHarper',
    provisional: '1995 YM10',
    type: 'outer_belt',
    H: 14.3,
    diameter: 5.8, // km, estimated from H
    discoveryYear: 1995,
    group: 'western',
    color: '#4ecdc4',
    a: 2.9501854,
    e: 0.0732149,
    i: 2.37967,
    omega: 103.47752,
    Omega: 162.85952,
    M0: 197.18489,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 15851,
    name: '(15851) ChrisFleming',
    designation: 'ChrisFleming',
    provisional: '1996 AD10',
    type: 'middle_belt',
    H: 13.2,
    diameter: 9.6, // km, estimated from H
    discoveryYear: 1996,
    group: 'western',
    color: '#4ecdc4',
    a: 2.6812791,
    e: 0.1419193,
    i: 12.20949,
    omega: 305.04787,
    Omega: 292.87814,
    M0: 99.80505,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 15887,
    name: '(15887) DaveClark',
    designation: 'DaveClark',
    provisional: '1997 ER26',
    type: 'outer_belt',
    H: 13.9,
    diameter: 7.0, // km, estimated from H
    discoveryYear: 1997,
    group: 'western',
    color: '#4ecdc4',
    a: 3.0569014,
    e: 0.2080772,
    i: 1.88802,
    omega: 192.65742,
    Omega: 167.30079,
    M0: 11.96902,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 15929,
    name: '(15929) EriClinton',
    designation: 'EriClinton',
    provisional: '1997 WQ11',
    type: 'outer_belt',
    H: 13.4,
    diameter: 8.8, // km, estimated from H
    discoveryYear: 1997,
    group: 'western',
    color: '#4ecdc4',
    a: 3.1678372,
    e: 0.1190011,
    i: 1.48842,
    omega: 167.54882,
    Omega: 53.40599,
    M0: 261.4856,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 15941,
    name: '(15941) Stevegauthier',
    designation: 'Stevegauthier',
    provisional: '1997 YX15',
    type: 'outer_belt',
    H: 12.8,
    diameter: 12, // km, estimated from H
    discoveryYear: 1997,
    group: 'western',
    color: '#4ecdc4',
    a: 3.0390712,
    e: 0.1121345,
    i: 14.43702,
    omega: 355.46519,
    Omega: 294.41492,
    M0: 326.93398,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 21367,
    name: '(21367) Edwardpleva',
    designation: 'Edwardpleva',
    provisional: '1997 LU1',
    type: 'outer_belt',
    H: 13.2,
    diameter: 9.6, // km, estimated from H
    discoveryYear: 1997,
    namedFor: 'Edward Pleva - Western\'s first geography professor, department head 1948-1968',
    group: 'western',
    color: '#4ecdc4',
    a: 2.9949045,
    e: 0.0580805,
    i: 12.78821,
    omega: 348.36589,
    Omega: 199.23148,
    M0: 263.07122,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 30304,
    name: '(30304) Denisvida',
    designation: 'Denisvida',
    provisional: '2000 HZ103',
    type: 'middle_belt',
    H: 15.1,
    diameter: 4.0, // km, estimated from H
    discoveryYear: 2000,
    namedFor: 'Denis Vida - Western meteor physicist, creator of the Global Meteor Network',
    group: 'western',
    color: '#4ecdc4',
    a: 2.5270311,
    e: 0.1014483,
    i: 14.40663,
    omega: 351.12204,
    Omega: 146.75575,
    M0: 43.1743,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 43293,
    name: '(43293) Banting',
    designation: 'Banting',
    provisional: '2000 GU1',
    type: 'outer_belt',
    H: 13.5,
    diameter: 8.4, // km, estimated from H
    discoveryYear: 2000,
    group: 'western',
    color: '#4ecdc4',
    a: 3.1703612,
    e: 0.0642115,
    i: 5.96423,
    omega: 85.52461,
    Omega: 235.45901,
    M0: 189.3722,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 99581,
    name: '(99581) Egal',
    designation: 'Egal',
    provisional: '2002 FQ35',
    type: 'outer_belt',
    H: 14.4,
    diameter: 5.5, // km, estimated from H
    discoveryYear: 2002,
    namedFor: 'Auriane Egal - meteor scientist, Western University',
    group: 'western',
    color: '#4ecdc4',
    a: 3.153976,
    e: 0.3173717,
    i: 24.26328,
    omega: 90.59845,
    Omega: 194.62436,
    M0: 96.06217,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 154902,
    name: '(154902) Davidtoth',
    designation: 'Davidtoth',
    provisional: '2004 RU247',
    type: 'outer_belt',
    H: 15.0,
    diameter: 4.2, // km, estimated from H
    discoveryYear: 2004,
    group: 'western',
    color: '#4ecdc4',
    a: 3.1328615,
    e: 0.1154374,
    i: 8.623,
    omega: 209.46234,
    Omega: 173.52262,
    M0: 358.26101,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 172996,
    name: '(172996) Stooke',
    designation: 'Stooke',
    provisional: '2006 KL141',
    type: 'middle_belt',
    H: 16.1,
    diameter: 2.5, // km, estimated from H
    discoveryYear: 2006,
    group: 'western',
    color: '#4ecdc4',
    a: 2.6639159,
    e: 0.0939704,
    i: 3.86596,
    omega: 276.33412,
    Omega: 49.29457,
    M0: 6.11981,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 177667,
    name: '(177667) Schieven',
    designation: 'Schieven',
    provisional: '2005 EV37',
    type: 'inner_belt',
    H: 17.2,
    diameter: 1.5, // km, estimated from H
    discoveryYear: 2005,
    discoverer: 'D. H. Levy & T. Glinos',
    namedFor: 'Gerald Schieven - Canadian astronomer, past president of RASC London Centre',
    group: 'western',
    color: '#4ecdc4',
    a: 2.2136292,
    e: 0.0572611,
    i: 4.51515,
    omega: 350.30182,
    Omega: 284.50581,
    M0: 4.36195,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 204786,
    name: '(204786) Wehlau',
    designation: 'Wehlau',
    provisional: '2006 KU131',
    type: 'middle_belt',
    H: 17.2,
    diameter: 1.5, // km, estimated from H
    discoveryYear: 2006,
    group: 'western',
    color: '#4ecdc4',
    a: 2.5862032,
    e: 0.0512284,
    i: 0.38685,
    omega: 84.20165,
    Omega: 287.63997,
    M0: 353.65391,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 233472,
    name: '(233472) Moorcroft',
    designation: 'Moorcroft',
    provisional: '2006 KB143',
    type: 'outer_belt',
    H: 16.6,
    diameter: 2.0, // km, estimated from H
    discoveryYear: 2006,
    namedFor: 'Donald Ross Moorcroft (1935-2015) - radar physicist, Chair of Physics at Western 1989-1998',
    group: 'western',
    color: '#4ecdc4',
    a: 2.9643447,
    e: 0.0641971,
    i: 1.7351016,
    omega: 312.8758512,
    Omega: 62.8848185,
    M0: 149.7,
    epoch: EPOCH_JPL_2025
  },
  {
    id: 277883,
    name: '(277883) Basu',
    designation: 'Basu',
    provisional: '2006 JA69',
    type: 'outer_belt',
    H: 16.4,
    diameter: 2.2, // km, estimated from H
    discoveryYear: 2006,
    group: 'western',
    color: '#4ecdc4',
    a: 2.8960914,
    e: 0.1108928,
    i: 6.84139,
    omega: 113.16853,
    Omega: 213.39321,
    M0: 247.50828,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 281067,
    name: '(281067) Barmby',
    designation: 'Barmby',
    provisional: '2006 KU130',
    type: 'outer_belt',
    H: 15.1,
    diameter: 4.0, // km, estimated from H
    discoveryYear: 2006,
    discoverer: 'P. A. Wiegert (Mauna Kea)',
    namedFor: 'Pauline Barmby - Western astronomer, Chair of Physics & Astronomy',
    group: 'western',
    color: '#4ecdc4',
    a: 3.15655875,
    e: 0.1412453,
    i: 26.732003,
    omega: 202.020628,
    Omega: 249.538288,
    M0: 250.048005,
    epoch: EPOCH_ASTORB_2013
  },
  {
    id: 282630,
    name: '(282630) Caroljones',
    designation: 'Caroljones',
    provisional: '2005 RL50',
    type: 'outer_belt',
    H: 15.4,
    diameter: 3.5, // km, estimated from H
    discoveryYear: 2005,
    discoverer: 'P. A. Wiegert (Mauna Kea)',
    namedFor: 'Carol Evelyn Jones - Western astronomer, Be star researcher',
    group: 'western',
    color: '#4ecdc4',
    a: 3.15096599,
    e: 0.12445746,
    i: 10.232915,
    omega: 131.338913,
    Omega: 205.56077,
    M0: 149.480434,
    epoch: EPOCH_ASTORB_2013
  },
  {
    id: 290156,
    name: '(290156) Houde',
    designation: 'Houde',
    provisional: '2005 QL183',
    type: 'inner_belt',
    H: 18.2,
    diameter: 1.0, // km, estimated from H
    discoveryYear: 2005,
    discoverer: 'P. A. Wiegert (Mauna Kea)',
    namedFor: 'Martin Houde - Western astronomer, star formation and magnetic fields',
    group: 'western',
    color: '#4ecdc4',
    a: 2.3893807,
    e: 0.1874872,
    i: 5.72947,
    omega: 184.01084,
    Omega: 116.04063,
    M0: 312.92388,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 290181,
    name: '(290181) Sigut',
    designation: 'Sigut',
    provisional: '2005 RZ50',
    type: 'middle_belt',
    H: 16.4,
    diameter: 2.2, // km, estimated from H
    discoveryYear: 2005,
    discoverer: 'P. A. Wiegert (Mauna Kea)',
    namedFor: 'T. A. Aaron Sigut - Western astronomer, circumstellar disks and Be stars',
    group: 'western',
    color: '#4ecdc4',
    a: 2.7392234,
    e: 0.2076085,
    i: 6.70803,
    omega: 48.58464,
    Omega: 254.88378,
    M0: 127.07259,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 291824,
    name: '(291824) Cami',
    designation: 'Cami',
    provisional: '2006 KH133',
    type: 'inner_belt',
    H: 16.9,
    diameter: 1.8, // km, estimated from H
    discoveryYear: 2006,
    discoverer: 'P. A. Wiegert (Mauna Kea)',
    namedFor: 'Jan Cami - Western astronomer, astrochemistry and cosmic fullerenes',
    group: 'western',
    color: '#4ecdc4',
    a: 2.4059038,
    e: 0.0429531,
    i: 6.7247,
    omega: 204.09698,
    Omega: 64.84563,
    M0: 188.26601,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 291849,
    name: '(291849) Orchestralondon',
    designation: 'Orchestralondon',
    provisional: '2006 OL2',
    type: 'middle_belt',
    H: 16.6,
    diameter: 2.0, // km, estimated from H
    discoveryYear: 2006,
    group: 'western',
    color: '#4ecdc4',
    a: 2.7526619,
    e: 0.2103087,
    i: 7.86636,
    omega: 260.1459,
    Omega: 121.75436,
    M0: 331.10543,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 292856,
    name: '(292856) Peeters',
    designation: 'Peeters',
    provisional: '2006 UE341',
    type: 'inner_belt',
    H: 17.3,
    diameter: 1.5, // km, estimated from H
    discoveryYear: 2006,
    discoverer: 'P. A. Wiegert (Mauna Kea)',
    namedFor: 'Els Peeters - Western astronomer, interstellar PAH emission',
    group: 'western',
    color: '#4ecdc4',
    a: 2.4817876,
    e: 0.1527732,
    i: 3.10962,
    omega: 233.71609,
    Omega: 28.31561,
    M0: 256.54907,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 298762,
    name: '(298762) Sarahgallagher',
    designation: 'Sarahgallagher',
    provisional: '2004 HT77',
    type: 'inner_belt',
    H: 18.8,
    diameter: 0.7, // km, estimated from H
    discoveryYear: 2004,
    discoverer: 'P. A. Wiegert (Mauna Kea)',
    namedFor: 'Sarah Gallagher - Western astronomer, quasar winds; CSA science advisor',
    group: 'western',
    color: '#4ecdc4',
    a: 2.1414697,
    e: 0.0858797,
    i: 2.23447,
    omega: 259.54577,
    Omega: 40.46299,
    M0: 184.22363,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 299518,
    name: '(299518) Metchev',
    designation: 'Metchev',
    provisional: '2006 CX63',
    type: 'inner_belt',
    H: 17.8,
    diameter: 1.2, // km, estimated from H
    discoveryYear: 2006,
    discoverer: 'P. A. Wiegert (Mauna Kea)',
    namedFor: 'Stanimir Metchev - Western professor, exoplanets and brown dwarfs',
    group: 'western',
    color: '#4ecdc4',
    a: 2.2604437,
    e: 0.0713591,
    i: 1.98253,
    omega: 327.29618,
    Omega: 277.71881,
    M0: 190.75639,
    epoch: EPOCH_MPC_2016
  },
  {
    id: 304122,
    name: '(304122) Ameliawehlau',
    designation: 'Ameliawehlau',
    provisional: '2006 JY73',
    type: 'inner_belt',
    H: 18.1,
    diameter: 1.0, // km, estimated from H
    discoveryYear: 2006,
    discoverer: 'P. A. Wiegert (Mauna Kea)',
    group: 'western',
    color: '#4ecdc4',
    a: 2.35726303,
    e: 0.18984209,
    i: 0.355943,
    omega: 130.737488,
    Omega: 254.353782,
    M0: 189.905365,
    epoch: EPOCH_ASTORB_2013
  },
  {
    id: 340891,
    name: '(340891) Londoncommorch',
    designation: 'Londoncommorch',
    provisional: '2007 CO54',
    type: 'inner_belt',
    H: 17.2,
    diameter: 1.5, // km, estimated from H
    discoveryYear: 2007,
    group: 'western',
    color: '#4ecdc4',
    a: 2.2705124,
    e: 0.1239299,
    i: 3.31295,
    omega: 259.85467,
    Omega: 293.92799,
    M0: 193.12356,
    epoch: EPOCH_MPC_2016
  },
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
  { from: 12125, to: 12343, group: 'dynamics' },  // Jamesjones - Martinbeech

  // Discovery Chain (CMOR meteor radar team)
  { from: 12014, to: 11980, group: 'discovery' },  // Bobhawkes - Ellis
  { from: 11980, to: 12050, group: 'discovery' },  // Ellis - Humecronyn
  { from: 12050, to: 12317, group: 'discovery' },  // Humecronyn - Madicampbell

  // Support Network
  { from: 12386, to: 12431, group: 'support' },  // Nikolova - Webster
  { from: 12431, to: 13745, group: 'support' },  // Webster - Mikecosta
  { from: 13745, to: 13806, group: 'support' },  // Mikecosta - Darmstrong

  // Outer Network
  { from: 14026, to: 14060, group: 'outer' },  // Esquerdo - Patersonewen
  { from: 14060, to: 14065, group: 'outer' },  // Patersonewen - Flegel
  { from: 14065, to: 14092, group: 'outer' },  // Flegel - Gaily
  { from: 14092, to: 14595, group: 'outer' },  // Gaily - Peaker
  { from: 14595, to: 14619, group: 'outer' },  // Peaker - Plotkin
  { from: 14619, to: 14697, group: 'outer' },  // Plotkin - Ronsawyer
  { from: 14697, to: 14994, group: 'outer' },  // Ronsawyer - Uppenkamp

  // Linking outer to inner
  { from: 14026, to: 12310, group: 'links' },  // Esquerdo - Londontario
  { from: 14994, to: 15025, group: 'links' },  // Uppenkamp - Uwontario

  // Late Discoveries Chain
  { from: 15849, to: 15851, group: 'late_disc' },  // Billharper - Chrisfleming
  { from: 15851, to: 15887, group: 'late_disc' },  // Chrisfleming - Daveclark
  { from: 15887, to: 15929, group: 'late_disc' },  // Daveclark - Ericlinton
  { from: 15929, to: 15941, group: 'late_disc' },  // Ericlinton - Stevegauthier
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
