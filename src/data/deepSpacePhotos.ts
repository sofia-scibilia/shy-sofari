export interface DeepSpacePhotoMeta {
  presetId: string;
  photoTitle: string;
  realSubject: string;
  credit: string;
  sourceUrl: string;
  isAnalog?: boolean;
  photoUrl: string;
}

const BASE = import.meta.env.BASE_URL;

function makePhoto(
  presetId: string,
  photoTitle: string,
  realSubject: string,
  credit: string,
  sourceUrl: string,
  isAnalog = false
): DeepSpacePhotoMeta {
  return {
    presetId,
    photoTitle,
    realSubject,
    credit,
    sourceUrl,
    isAnalog,
    photoUrl: `${BASE}src/assets/images/deep-space-photos/${presetId}.jpg`,
  };
}

export const DEEP_SPACE_PHOTOS: Record<string, DeepSpacePhotoMeta> = {
  ringed_exoplanet: makePhoto(
    'ringed_exoplanet',
    'Saturn Backlit by the Sun (Cassini)',
    'Real Cassini photograph of Saturn and its icy rings (used as an analog for a ringed exoplanet).',
    'NASA/JPL-Caltech/SSI',
    'https://images.nasa.gov/details/PIA21345',
    true
  ),
  halley_comet: makePhoto(
    'halley_comet',
    'Comet NEOWISE (C/2020 F3) and the ISS',
    'Real photograph of Comet NEOWISE with the International Space Station streaking overhead.',
    'NASA/Bill Ingalls',
    'https://images.nasa.gov/details/NHQ202007180001'
  ),
  asteroid_belt: makePhoto(
    'asteroid_belt',
    'Asteroid 101955 Bennu (OSIRIS-REx)',
    'Real spacecraft mosaic of near-Earth rubble-pile asteroid Bennu.',
    'NASA/Goddard/University of Arizona',
    'https://science.nasa.gov/solar-system/asteroids/101955-bennu/'
  ),
  white_dwarf: makePhoto(
    'white_dwarf',
    'Sirius A and Sirius B (Hubble)',
    'Real Hubble image of bright star Sirius A and the tiny white dwarf companion Sirius B at lower left.',
    'NASA, ESA, H. Bond, E. Nelan (STScI), M. Barstow (Univ. of Leicester)',
    'https://esahubble.org/images/heic0516a/'
  ),
  ice_moon: makePhoto(
    'ice_moon',
    'Europa Stunning Surface (Galileo)',
    'Real Galileo spacecraft mosaic of Jupiter’s fractured icy moon Europa.',
    'NASA/JPL-Caltech/SETI Institute',
    'https://images.nasa.gov/details/PIA19048'
  ),
  kuiper_dwarf: makePhoto(
    'kuiper_dwarf',
    'The Rich Color Variations of Pluto (New Horizons)',
    'Real enhanced-color New Horizons photograph of Kuiper Belt dwarf planet Pluto.',
    'NASA/JHUAPL/SwRI',
    'https://images.nasa.gov/details/PIA19952'
  ),
  meteor_shower: makePhoto(
    'meteor_shower',
    'Perseid Meteor Shower from the ISS',
    'Real photograph taken from the International Space Station showing Earth’s horizon, airglow, and a Perseid meteor.',
    'NASA/ISS Expedition 44',
    'https://www.flickr.com/photos/nasa2explore/20791490485/'
  ),
  crab_nebula: makePhoto(
    'crab_nebula',
    'Most Detailed Image of the Crab Nebula (Hubble)',
    'Real Hubble mosaic of the Crab Nebula (M1), an expanding supernova remnant.',
    'NASA, ESA, J. Hester and A. Loll (Arizona State Univ.)',
    'https://images.nasa.gov/details/PIA03606'
  ),
  binary_stars: makePhoto(
    'binary_stars',
    'Dust Rings in the Wolf-Rayet 140 System (JWST)',
    'Real JWST mid-infrared image of nested dust shells forged by the colliding-wind binary star system WR 140.',
    'NASA, ESA, CSA, STScI, JPL-Caltech',
    'https://images.nasa.gov/details/PIA25432'
  ),
  red_supergiant: makePhoto(
    'red_supergiant',
    'Light Echo Around V838 Monocerotis (Hubble)',
    'Real Hubble image of the luminous star V838 Monocerotis illuminating concentric expanding dust shells.',
    'NASA, ESA, and H. Bond (STScI)',
    'https://images.nasa.gov/details/GSFC_20171208_Archive_e002156'
  ),
  blue_hypergiant: makePhoto(
    'blue_hypergiant',
    'Tarantula Nebula & Young Blue Cluster R136 (JWST NIRCam)',
    'Real JWST near-infrared image of the Tarantula Nebula cavity carved by massive young blue stars in cluster R136.',
    'NASA, ESA, CSA, STScI, Webb ERO Production Team',
    'https://esawebb.org/images/weic2212a/'
  ),
  solar_flare: makePhoto(
    'solar_flare',
    'Twisting Solar Prominences (SDO)',
    'Real extreme-ultraviolet Solar Dynamics Observatory photograph of magnetic plasma prominences erupting from the Sun.',
    'NASA/GSFC/SDO',
    'https://images.nasa.gov/details/PIA22661'
  ),
  protostar: makePhoto(
    'protostar',
    'Protostar L1527 in Taurus (JWST NIRCam)',
    'Real JWST near-infrared image of newborn protostar L1527 hidden in the neck of an hourglass dust cloud.',
    'NASA, ESA, CSA, STScI',
    'https://esawebb.org/images/weic2219a/'
  ),
  globular_cluster: makePhoto(
    'globular_cluster',
    'Globular Cluster Omega Centauri (Hubble)',
    'Real Hubble image packed with ancient stars in globular cluster Omega Centauri (NGC 5139).',
    'NASA, ESA, and the Hubble SM4 ERO Team',
    'https://esahubble.org/images/heic0809a/'
  ),
  lava_exoplanet: makePhoto(
    'lava_exoplanet',
    'Global Image of Io in True Color (Galileo)',
    'Real Galileo spacecraft image of Jupiter’s volcanically active moon Io (analog for a magma-tide exoplanet).',
    'NASA/JPL/University of Arizona',
    'https://images.nasa.gov/details/PIA02308',
    true
  ),
  hex_telescope: makePhoto(
    'hex_telescope',
    'JWST Golden Primary Mirror (NASA GSFC)',
    'Real cleanroom photograph of the James Webb Space Telescope’s 18 gold-coated hexagonal mirror segments.',
    'NASA/Chris Gunn',
    'https://images.nasa.gov/details/GSFC_20171208_Archive_e000368'
  ),
  spiral_galaxy: makePhoto(
    'spiral_galaxy',
    'Andromeda Galaxy M31 in Ultraviolet (GALEX)',
    'Real ultraviolet composite observation of the Andromeda spiral galaxy (M31) from NASA’s GALEX space telescope.',
    'NASA/JPL-Caltech',
    'https://images.nasa.gov/details/PIA15416'
  ),
  pulsar: makePhoto(
    'pulsar',
    'Crab Pulsar & Nebula in X-Rays (Chandra)',
    'Real Chandra X-ray image showing the bright central Crab Pulsar neutron star, inner ring, and polar jets.',
    'NASA/CXC/SAO/F. Seward et al.',
    'https://chandra.harvard.edu/photo/2002/0052/'
  ),
  solar_eclipse: makePhoto(
    'solar_eclipse',
    '2017 Total Solar Eclipse (NASA Armstrong)',
    'Real NASA photograph of the August 2017 total solar eclipse and bright diamond-ring corona.',
    'NASA/Carla Thomas',
    'https://images.nasa.gov/details/AFRC2017-0233-009'
  ),
  dark_matter_halo: makePhoto(
    'dark_matter_halo',
    'Webb’s First Deep Field SMACS 0723 (JWST)',
    'Real JWST image of galaxy cluster SMACS 0723 bending distant galaxy light—revealing dark matter mass distribution.',
    'NASA, ESA, CSA, and STScI',
    'https://images.nasa.gov/details/webb_first_deep_field',
    true
  ),
  space_aurora: makePhoto(
    'space_aurora',
    'Vivid Auroras in Jupiter’s Atmosphere (Hubble)',
    'Real Hubble ultraviolet aurora observation overlaid on an optical Hubble image of Jupiter.',
    'NASA, ESA, and J. Nichols (University of Leicester)',
    'https://images.nasa.gov/details/hubble-captures-vivid-auroras-in-jupiters-atmosphere_28000029525_o'
  ),
  deep_space_probe: makePhoto(
    'deep_space_probe',
    'Voyager Golden Record — "The Sounds of Earth"',
    'Real NASA photograph of the gold-plated copper phonograph record mounted aboard the Voyager spacecraft.',
    'NASA/JPL (GPN-2000-001976)',
    'https://commons.wikimedia.org/wiki/File:The_Sounds_of_Earth_-_GPN-2000-001976.jpg'
  ),
  quasar: makePhoto(
    'quasar',
    'Quasar 3C 273 and Relativistic Jet (Hubble)',
    'Real Hubble ACS image of bright quasar 3C 273 and its glowing relativistic jet extending to the upper left.',
    'NASA/ESA',
    'https://esahubble.org/images/heic0303b/'
  ),
  magnetar: makePhoto(
    'magnetar',
    'Supernova Remnant RCW 103 & Magnetar (Chandra)',
    'Real Chandra X-ray composite of supernova remnant RCW 103 containing a slowly spinning magnetar at its center.',
    'NASA/CXC/Penn State/G. Garmire et al.',
    'https://chandra.harvard.edu/photo/2016/rcw103/'
  ),
  pillars_nebula: makePhoto(
    'pillars_nebula',
    'Pillars of Creation in M16 (JWST NIRCam)',
    'Real JWST near-infrared image of towering dust and gas pillars in the Eagle Nebula (M16).',
    'NASA, ESA, CSA, STScI',
    'https://science.nasa.gov/mission/webb/pillars-of-creation/'
  ),
  gravity_lens: makePhoto(
    'gravity_lens',
    'Hubble Sees a Smiling Lens (SDSS J1038+4849)',
    'Real Hubble image of galaxy cluster SDSS J1038+4849 distorting background galaxies into gravitational lensing arcs.',
    'NASA/ESA',
    'https://images.nasa.gov/details/GSFC_20171208_Archive_e000791'
  ),
  dyson_ring: makePhoto(
    'dyson_ring',
    'Fomalhaut Dusty Debris Disk (JWST MIRI)',
    'Real JWST mid-infrared image of natural dusty debris belts orbiting the young star Fomalhaut (no real Dyson ring exists).',
    'NASA, ESA, CSA, A. Gáspár, A. Pagan (STScI)',
    'https://science.nasa.gov/mission/webb/fomalhaut-dust-rings/',
    true
  ),
  supernova: makePhoto(
    'supernova',
    'Cassiopeia A Supernova Remnant (JWST NIRCam)',
    'Real JWST near-infrared image showing intricate knots of glowing debris inside supernova remnant Cassiopeia A.',
    'NASA, ESA, CSA, STScI, D. Milisavljevic, I. De Looze, T. Temim',
    'https://esawebb.org/images/weic2330a/'
  ),
  wormhole: makePhoto(
    'wormhole',
    'Cartwheel Galaxy (JWST NIRCam + MIRI)',
    'Real JWST image of the collisional ring Cartwheel Galaxy (traversable wormholes are theoretical and have no photograph).',
    'NASA, ESA, CSA, STScI',
    'https://esawebb.org/images/weic2211a/',
    true
  ),
  black_hole: makePhoto(
    'black_hole',
    'Supermassive Black Hole M87* (EHT)',
    'First direct radio-interferometry image of the supermassive black hole shadow at the center of galaxy M87.',
    'Event Horizon Telescope Collaboration (NASA/NSF/ESO)',
    'https://images.nasa.gov/details/PIA23122'
  ),
  ring_nebula: makePhoto(
    'ring_nebula',
    'Ring Nebula M57 (JWST NIRCam)',
    'Real JWST near-infrared image of the glowing gas shell of planetary nebula Messier 57 (Ring Nebula).',
    'NASA, ESA, CSA, STScI, M. Barlow, N. Cox, R. Wesson',
    'https://esawebb.org/images/weic2320a/'
  ),
  crescent_moon_phase: makePhoto(
    'crescent_moon_phase',
    'Waning Crescent Moon from the ISS',
    'Real photograph of Earth’s waning crescent Moon captured against the blackness of space from the ISS.',
    'NASA/ISS Expedition 71',
    'https://images.nasa.gov/details/iss071e407666'
  ),
};

export function getDeepSpacePhoto(presetId?: string): DeepSpacePhotoMeta | undefined {
  if (!presetId) return undefined;
  return DEEP_SPACE_PHOTOS[presetId];
}
