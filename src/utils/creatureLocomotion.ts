import { MovementStyle, SafariCreature } from '../types/safari';

const FLYING_PRESET_IDS = new Set([
  // Savanna flyers
  'hornbill',
  'weaver_bird',
  'crowned_eagle',
  // Woodland flyers
  'barn_owl',
  'woodpecker',
  'kingfisher',
  'luna_moth',
  'woodland_robin',
  'blue_jay',
  'red_hawk',
  'pine_goshawk',
  // Deep Space fast celestial movers
  'halley_comet',
  'meteor_shower',
  'solar_flare',
  'deep_space_probe',
  'hex_telescope',
  // Arctic flyers
  'arctic_tern',
  'snowy_owl',
  'snow_bunting',
  'gyrfalcon',
  'snow_petrel',
  // Christmas flyers
  'santa_robin',
  'snow_angel_owl',
  'aurora_swan',
  'santa_sleigh',
  'winter_cardinal',
  'turtledove',
  'angel_cat',
  'golden_owl',
  'sugarplum_sparrow',
  'north_star_phoenix',
  // Tour de France 2027 flyers
  'tdf_red_kite',
  'tdf_barn_swallow',
  'tdf_sunflower_bee',
  'tdf_pelican_cam',
  'tdf_magpie_marshal',
  'tdf_cornflower_butterfly',
  'tdf_lavender_sparrow',
  'tdf_ventoux_eagle',
  'tdf_tricolor_falcon',
  // Wimbledon flyers
  'wim_umpire_owl',
  'wim_chalk_robin',
  'wim_pimms_bee',
  'wim_pigeon_spectator',
  'wim_ace_falcon',
  'wim_championship_eagle',
  'wim_clover_sparrow',
  'wim_hydrangea_butterfly',
  'wim_net_kingfisher',
  // Grand Prix Speedway flyers
  'gp_camera_drone',
  'gp_tv_chopper',
  'gp_goodyear_blimp',
  // Mount Olympus flyers
  'oly_athena_owl',
  'oly_hermes',
  'oly_iris',
  'oly_nike',
  'oly_zephyrus',
  'oly_zeus_eagle',
  'oly_pegasus',
  'oly_phoenix_helios',
  // Ballet & Dance Academy flyers & grand-jeté leapers
  'ballet_leap_boy',
  'ballet_ribbon_girl',
  'ballet_sugarplum_fairy',
  'ballet_bluebird_duo',
  'ballet_monarch_ribbon',
  'ballet_violin_sparrow',
  'ballet_frog_leaper',
  'ballet_firebird',
  'ballet_starlight_swan',
  // Victory Battle Island flyers & gliders
  'fn_battle_bus',
  'fn_glider_scout',
  'fn_supply_crate',
  'fn_boogie_disco',
  'fn_unicorn_pickaxe',
  'fn_raven_scout',
  'fn_storm_dragon',
  // Starlight Big Top Circus aerialists & flyers
  'cir_trapeze_lila',
  'cir_aerial_silk_butterfly',
  'cir_balloon_airship',
  'cir_umbrella_rabbit',
  'cir_knife_target_owl',
  'cir_cannon_stunt',
  'cir_golden_griffin',
  // Prehistoric Dino Valley flyers
  'pre_archaeopteryx',
  'pre_pteranodon',
  'pre_quetzalcoatlus',
  // Sunny Beach Volleyball flyers & leaping spikers
  'vb_spiker_zoe',
  'vb_seagull_ace',
  'vb_pelican_coach',
  'vb_kite_glider',
  'vb_kangaroo_jumper',
  'vb_camera_blimp',
  'vb_eagle_ace',
  'vb_golden_mvp',
  // Kanto Wildwood Meadow Pokemon flyers
  'pk_pidgey',
  'pk_butterfree',
  'pk_gengar',
  'pk_charizard',
  'pk_dragonite',
  'pk_articuno',
  'pk_lugia',
  'pk_mew',
]);

const SWIMMING_PRESET_IDS = new Set([
  // Coral Reef swimmers (hermit_crab & starfish crawl along seabed -> walk)
  'clownfish',
  'seahorse',
  'sea_turtle',
  'octopus',
  'manta_ray',
  'blue_tang',
  'lionfish',
  'pufferfish',
  'moray_eel',
  'dolphin',
  'hammerhead',
  'jellyfish',
  'nautilus',
  'angelfish',
  'parrotfish',
  'dugong',
  'mandarin_fish',
  'spotted_eagle_ray',
  'damselfish',
  'butterflyfish',
  'cleaner_shrimp',
  'blenny',
  'cuttlefish',
  'boxfish',
  'coral_goby',
  'sea_dragon',
  'sunfish',
  'whale_shark',
  'ribbon_eel',
  'blue_whale',
  // Woodland aquatic swimmers
  'river_otter',
  'beaver',
  // Deep Space zero-gravity drifting cosmic phenomena
  'black_hole',
  'quasar',
  'spiral_galaxy',
  'pulsar',
  'supernova',
  'ringed_exoplanet',
  'wormhole',
  'binary_stars',
  'asteroid_belt',
  'red_supergiant',
  'blue_hypergiant',
  'white_dwarf',
  'magnetar',
  'pillars_nebula',
  'solar_eclipse',
  'dark_matter_halo',
  'gravity_lens',
  'protostar',
  'globular_cluster',
  'ice_moon',
  'lava_exoplanet',
  'kuiper_dwarf',
  'space_aurora',
  'dyson_ring',
  'crab_nebula',
  'ring_nebula',
  'crescent_moon_phase',
  // Arctic swimmers
  'narwhal',
  'beluga',
  'orca',
  'sea_otter',
  'king_eider',
  'guillemot',
  'aurora_krill',
  'arctic_porpoise',
  'bowhead_whale',
  'ice_seal_pup',
  // Christmas swimmers
  'north_pole_narwhal',
  // Tour de France 2027 stream swimmers
  'tdf_loire_otter',
  'tdf_cardiff_swan',
  // Wimbledon pond swimmers
  'wim_royal_swan',
  'wim_pond_frog',
  'wim_chalk_mallard',
  // Mount Olympus Aegean pool swimmers
  'oly_hippocampus',
  'oly_dolphin_delphin',
  'oly_triton',
  // Prehistoric Dino Valley lagoon swimmers
  'pre_trilobite',
  'pre_ammonite',
  'pre_diplocaulus',
  'pre_ichthyosaurus',
  'pre_plesiosaurus',
  'pre_sarcosuchus',
  'pre_mosasaurus',
  // Sunny Beach Volleyball coastal swimmers
  'vb_turtle_keeper',
  'vb_otter_libero',
  'vb_dolphin_spiker',
  'vb_swan_ace',
  // Kanto Wildwood Meadow crystal pond swimmers
  'pk_squirtle',
  'pk_psyduck',
  'pk_magikarp',
  'pk_vaporeon',
  'pk_lapras',
  'pk_gyarados',
]);

const FLY_KEYWORDS =
  /\b(bird|owl|hawk|eagle|kite|swallow|robin|crow|raven|pigeon|jay|tern|falcon|vulture|hornbill|bat|moth|butterfly|bee|firefly|hummingbird|macaw|toucan|phoenix|pegasus|fairy|griffin|quetzalcoatlus|pteranodon|archaeopteryx|pterosaur|avisaurus|ghost|boo|sleigh|angel|dove|shuttle|rocket|probe|satellite|telescope|comet|meteor|will-o-the-wisp|pelican|cardinal|woodpecker|kingfisher|bunting|puffin|glider|dragon|drone|chopper|helicopter|blimp|airship)\b/i;

const SWIM_KEYWORDS =
  /\b(fish|whale|shark|dolphin|ray|turtle|octopus|jelly|squid|cuttle|eel|seahorse|dugong|narwhal|beluga|orca|porpoise|mermaid|ogopogo|bakunawa|axolotl|koi|nautilus|krill|otter|swan|eider|guillemot|swimmer|mosasaurus|plesiosaurus|ichthyosaurus|ammonite|trilobite|diplocaulus|sarcosuchus|black hole|quasar|galaxy|nebula|pulsar|supernova|exoplanet|planet|wormhole|asteroid|supergiant|hypergiant|white dwarf|magnetar|eclipse|dark matter|protostar|cluster|moon|dyson|aurora)\b/i;

export function inferMovementFromText(text: string): MovementStyle {
  const normalized = text.replace(/[_:-]+/g, ' ');
  if (SWIM_KEYWORDS.test(normalized)) return 'swim';
  if (FLY_KEYWORDS.test(normalized)) return 'fly';
  return 'walk';
}

export function resolveCreatureMovement(creature: SafariCreature): MovementStyle {
  if (
    creature.movementStyle === 'fly' ||
    creature.movementStyle === 'swim' ||
    creature.movementStyle === 'walk'
  ) {
    return creature.movementStyle;
  }

  if (creature.artworkType === 'preset' && creature.presetId) {
    if (FLYING_PRESET_IDS.has(creature.presetId)) return 'fly';
    if (SWIMMING_PRESET_IDS.has(creature.presetId)) return 'swim';
    if (creature.presetId.startsWith('ss_')) {
      return inferMovementFromText(`${creature.presetId} ${creature.name}`);
    }
    return 'walk';
  }

  if (creature.artworkType === 'custom-builder' && creature.customDesign) {
    if (
      creature.customDesign.bodyShape === 'bird' ||
      creature.customDesign.accessory === 'wings'
    ) {
      return 'fly';
    }
    if (
      creature.customDesign.bodyShape === 'swimmer' ||
      creature.customDesign.bodyShape === 'drifter' ||
      creature.customDesign.accessory === 'fins'
    ) {
      return 'swim';
    }
    return 'walk';
  }

  return inferMovementFromText(`${creature.name} ${creature.speciesTag}`);
}

export function getMovementLabel(style: MovementStyle): string {
  switch (style) {
    case 'fly':
      return 'Flies';
    case 'swim':
      return 'Swims';
    case 'walk':
    default:
      return 'Walks';
  }
}
