// Level 5: Crystal Frost Ridge ("برفیلی چوٹی") — Frosty Dusk
// 3 Main Missions:
//   Mission 13: Slippery Path (Slippery ice skating & warm fire pots, push Supply Sled & light Lodge Lamp [F])
//   Mission 14: Snowball Escape (Duck into Stone Shelters when Snowball Chutes glow, close Cliff Gate, open Hot-Water Tap & melt Crystal Cave)
//   Mission 15: Sky Lift Rescue (Find Warmth Pack behind Warm Cave Secret Wall [F], fix all 3 steps of Sky-Lift Machine & turn on Sky Lift Switch)
// 2 Optional Side Challenges (Cozy Igloo Snowman, Outer Ice Ring Spark)

export const LEVEL_5_CRYSTAL_FROST = {
  levelId: 5,
  name: "Crystal Frost Ridge",
  urduLabel: "برفیلی چوٹی",
  theme: "crystal_frost",
  timeOfDay: "dusk",
  timeLabel: "Frosty Dusk",
  defaultAmbience: "snow",
  defaultZoneName: "Snow Trail",
  defaultZoneSubtitle: "Cableway path, warm fire pots, and pine snowdrifts",
  worldWidth: 2560,
  worldHeight: 1760,
  spawn: { x: 220, y: 1480 },
  missionSpawns: {
    13: { x: 220, y: 1480 },
    14: { x: 1140, y: 1120 },
    15: { x: 1180, y: 1060 },
  },
  ambientDarkness: { active: false, alpha: 0 },

  // Warmth & Cold Survival (active on M13-M15; disabled in Open Valley Festival)
  coldRate: 4.5,
  coldMissions: [13, 14, 15],

  terrainZones: [
    { x: 0, y: 0, w: 2560, h: 1760, texture: "tile_snow_ground", worldBadge: false, label: "Snow Trail", subtitle: "Cableway path, warm fire pots, and pine snowdrifts" },
    // Snow Trail (Arrival Cableway, West Pine Trail & Southern Snow Path)
    { x: 36, y: 1260, w: 980, h: 464, texture: "tile_snow_ground", worldBadge: false, label: "Snow Trail", subtitle: "Cableway path, warm fire pots, and pine snowdrifts" },
    { x: 36, y: 380, w: 294, h: 880, texture: "tile_snow_ground", worldBadge: false, label: "Snow Trail", subtitle: "Quiet pine trail beside the frozen lake" },
    { x: 120, y: 1360, w: 1280, h: 200, texture: "tile_snow_path", badgeX: 138, badgeY: 1372, label: "Snow Trail", subtitle: "Cableway path, warm fire pots, and pine snowdrifts" },
    { x: 180, y: 650, w: 130, h: 720, texture: "tile_snow_path" },
    { x: 370, y: 1240, w: 160, h: 125, texture: "tile_snow_path" },
    // Frozen Lake (Crystal Ice Pond, Thin Ice Slabs & Warmth Lodge North Shore)
    { x: 330, y: 360, w: 685, h: 900, texture: "tile_snow_ground", worldBadge: false, label: "Frozen Lake", subtitle: "Slippery pond ice, Warmth Lodge, and snow rim" },
    { x: 340, y: 720, w: 660, h: 520, texture: "tile_ice_patch", badgeX: 356, badgeY: 734, label: "Frozen Lake", subtitle: "Slippery pond ice, Warmth Lodge, and snow rim" },
    { x: 460, y: 650, w: 460, h: 80, texture: "tile_snow_path" },
    // Frosty Mountain Camp (Warm Camp Pass, Hot-Water Tap & Snowball Shelters)
    { x: 1015, y: 785, w: 600, h: 939, texture: "tile_snow_ground", worldBadge: false, label: "Frosty Mountain Camp", subtitle: "Warm campfires, Stone Shelters, and Snowball Chutes" },
    { x: 1020, y: 820, w: 580, h: 520, texture: "tile_snow_path", badgeX: 1034, badgeY: 832, label: "Frosty Mountain Camp", subtitle: "Warm campfires, Stone Shelters, and Snowball Chutes" },
    // Crystal Pass (Crystal Warm-Water Cave & Northern Alpine Approach)
    { x: 36, y: 36, w: 1280, h: 350, texture: "tile_snow_ground", worldBadge: false, label: "Crystal Pass", subtitle: "Alpine pass above Warmth Lodge toward Crystal Cave" },
    { x: 1300, y: 36, w: 1224, h: 750, texture: "tile_snow_ground", worldBadge: false, label: "Crystal Pass", subtitle: "Glowing ice crystals and warm spring cavern" },
    { x: 1320, y: 140, w: 1080, h: 640, texture: "tile_cave_floor", badgeX: 1354, badgeY: 168, label: "Crystal Pass", subtitle: "Glowing ice crystals and warm spring cavern" },
    // Windy Sky-Lift Ridge (Sky-Lift Machine & Summit Lift Portal)
    { x: 1615, y: 785, w: 909, h: 939, texture: "tile_snow_ground", worldBadge: false, label: "Windy Sky-Lift Ridge", subtitle: "High ridge shelter and frozen Sky-Lift Machine" },
    { x: 1620, y: 820, w: 720, h: 580, texture: "tile_snow_path", badgeX: 1634, badgeY: 832, label: "Windy Sky-Lift Ridge", subtitle: "High ridge shelter and frozen Sky-Lift Machine" },
    { x: 2330, y: 1130, w: 150, h: 160, texture: "tile_snow_path" },
  ],

  waterZones: [],
  bridges: [],

  // Slippery ice surfaces (glide momentum + sparkle trail)
  iceZones: [
    { id: "l5_main_ice_pond", x: 340, y: 720, w: 660, h: 410, friction: 0.96 },
  ],

  // Thin Ice Hazards on Crystal Pond (M13 — avoid cracking slabs!)
  thinIcePatches: [
    { id: "l5_thin_1", missionId: 13, x: 560, y: 920, w: 120, h: 90 },
    { id: "l5_thin_2", missionId: 13, x: 720, y: 880, w: 115, h: 90 },
    { id: "l5_thin_3", missionId: 13, x: 720, y: 1030, w: 115, h: 85 },
    { id: "l5_thin_4", missionId: 13, x: 870, y: 950, w: 110, h: 95 },
    { id: "l5_thin_5", missionId: 13, difficultyMin: "medium", x: 680, y: 1090, w: 115, h: 65 },
    { id: "l5_thin_6", missionId: 13, difficultyMin: "hard", x: 840, y: 1085, w: 115, h: 65 },
  ],

  // Warmth Shelter Zones & Fire Pots (M13-M15)
  warmthZones: [
    { id: "l5_warm_trail", x: 240, y: 1450, radius: 115, showHearth: true },
    { id: "l5_warm_rim_mid", x: 985, y: 1205, radius: 95, showHearth: true },
    { id: "l5_warm_igloo_door", x: 670, y: 695, radius: 105, showHearth: true },
    { id: "l5_warm_igloo_inside", x: 670, y: 540, radius: 150, showHearth: false },
    { id: "l5_warm_camp", x: 1140, y: 1100, radius: 125, showHearth: true },
    { id: "l5_warm_cave_geo", x: 1840, y: 460, radius: 520, showHearth: false },
    { id: "l5_warm_lift", x: 2120, y: 1100, radius: 110, showHearth: true },
  ],

  // Zero empty-sky rock circles! All snowballs roll strictly from rendered Snowball Chutes!
  telegraphStrikes: [],

  // Safe Stone Shelters where players wait safely as snowballs roll past
  safeAlcoves: [
    { id: "l5_alcove_west", x: 1115, y: 925, radius: 48, label: "Stone Shelter" },
    { id: "l5_alcove_east", x: 1425, y: 865, radius: 48, label: "Cave Mouth Stone Shelter" },
    { id: "l5_alcove_ridge", x: 1990, y: 1010, radius: 50, label: "Ridge Stone Shelter" },
  ],

  // Cold Mountain Winds & Shelters (M15)
  windGust: {
    missions: [15],
    dirX: -1,
    dirY: 0.25,
    strength: 215,
    calmMs: 3600,
    shiftIntervalMs: 11000,
    shiftWarnMs: 3000,
    directions: [
      { x: -1, y: 0.25, label: "West Cold Wind" },
      { x: -0.45, y: 0.85, label: "Downhill Snow Wind" },
    ],
  },
  windShelters: [
    { id: "l5_ws_1", x: 1760, y: 1080, radius: 66 },
    { id: "l5_ws_2", x: 1940, y: 960, radius: 66 },
    { id: "l5_ws_3", x: 2240, y: 820, radius: 66 },
    { id: "l5_ws_4", x: 2120, y: 1100, radius: 68 },
  ],

  // Hot-Water Tap (Mission 14)
  steamValves: [
    { id: "l5_valve_1", missionId: 14, x: 1140, y: 1180, label: "Hot-Water Tap [E]" },
  ],

  // Frozen Cave Door melted by shining Lamp [F] after opening Hot-Water Tap (Mission 14)
  frostDoors: [
    {
      id: "l5_crystal_frost_door",
      missionId: 14,
      x: 1510,
      y: 770,
      w: 110,
      h: 28,
      requiresValves: 1,
      label: "Frozen Cave Door (Open Hot-Water Tap + Shine Lamp [F])",
    },
  ],

  // Visible Snowball Chutes (startX, startY render snow_slope_chute sprites with brief glow warning!)
  rollingHazards: [
    {
      id: "l5_m14_chute_west",
      missionId: 14,
      kind: "snowball",
      texture: "rolling_snowball",
      startX: 1180,
      startY: 790,
      endX: 1180,
      endY: 1075,
      speed: 168,
      intervalMs: 3200,
    },
    {
      id: "l5_m14_chute_east",
      missionId: 14,
      difficultyMin: "medium",
      kind: "snowball",
      texture: "rolling_snowball",
      startX: 1495,
      startY: 790,
      endX: 1495,
      endY: 1065,
      speed: 178,
      intervalMs: 3400,
    },
    {
      id: "l5_ridge_snowball",
      missionId: 15,
      kind: "snowball",
      texture: "rolling_snowball",
      startX: 2220,
      startY: 880,
      endX: 1780,
      endY: 1100,
      speed: 185,
      intervalMs: 3100,
    },
  ],

  guards: [
    {
      id: "l5_ice_guard",
      role: "concerned",
      missionId: 13,
      name: "Trail Guard Tariq",
      x: 670,
      y: 1105,
      blockRadius: 42,
      resolveByTalk: true,
      moveAfterResolveX: 740,
      moveAfterResolveY: 1110,
      blockedText: "Careful! Warm water under the middle pond cracked the ice, and the outer ice is super slippery!",
      resolvedText: "Move gently on the slippery ice, stay off the cracked middle slabs, push the Supply Sled along the south snow edge, and light the Lodge Lamp [F]!",
    },
  ],

  // Snowman & Outer Ice Ring Optional Challenges
  snowmanSpots: [
    { id: "l5_igloo_snowman", x: 860, y: 650, optionalChallengeId: "opt_l5_snowman", label: "Dress Cozy Igloo Snowman [E]" },
  ],

  buildings: [
    { id: "b5_igloo_tea", name: "Frost Ridge Warmth Lodge", archStyle: "prayer_dome", windowLit: true, x: 520, y: 420, w: 300, h: 240, roofColor: "#DCEEF7", roofTrim: "#E8B45B", floorTexture: "tile_interior_floor" },
  ],

  walls: [
    { x: 0, y: 0, w: 2560, h: 36, color: "#4D697D" },
    { x: 0, y: 1724, w: 2560, h: 36, color: "#4D697D" },
    { x: 0, y: 36, w: 36, h: 1688, color: "#4D697D" },
    { x: 2524, y: 36, w: 36, h: 1688, color: "#4D697D" },

    // Crystal Cave Southern Wall (door gap x: 1455..1565 sealed by frostDoor; sealed east edge up to x=2400)
    { x: 1320, y: 760, w: 135, h: 24, color: "#3D4E60" },
    { x: 1565, y: 760, w: 835, h: 24, color: "#3D4E60" },
    { x: 1320, y: 140, w: 24, h: 644, color: "#3D4E60" },
    { x: 2376, y: 140, w: 24, h: 644, color: "#3D4E60" },
    // Interior partition framing Warm-Spring Secret Wall (gap y: 420..580)
    { x: 2128, y: 140, w: 24, h: 280, color: "#3D4E60" },
    { x: 2128, y: 580, w: 24, h: 180, color: "#3D4E60" },
  ],

  secretWalls: [
    { id: "l5_warm_spring_tunnel", x: 2140, y: 500, w: 24, h: 160, color: "#4D697D", label: "Warm Cave Secret Wall", missionId: 15 },
  ],

  doors: [],

  // M13: Supply Sled along firm southern pond rim; M14: Glow Stone inside Crystal Cave
  pushBlocks: [
    {
      id: "l5_ice_hearth_block",
      missionId: 13,
      x: 430,
      y: 1155,
      targetX: 920,
      targetY: 1155,
      texture: "hearth_cart",
      iceSlide: false,
      snapRadius: 34,
      label: "Supply Sled",
      placedToast: "Supply Sled parked on firm snow — glide around the safe pond edge to light the Lodge Lamp [F]!",
    },
    {
      id: "l5_cave_prism_block",
      missionId: 14,
      x: 1420,
      y: 460,
      targetX: 1620,
      targetY: 460,
      texture: "sun_prism_block",
      snapRadius: 30,
      sound: "bloom",
      label: "Glow Stone",
      placedToast: "Warm cave air path opened inside Crystal Cave!",
    },
  ],

  taskNodes: [
    // M13: Lodge Lamp inside Warmth Lodge
    { id: "l5_hearth_1", missionId: 13, x: 670, y: 560, texture: "hearth_brazier", doneTexture: "hearth_brazier_lit", requiresFanoos: true, autoOnFanoos: true, sound: "beacon", verb: "Light Lamp", label: "Lodge Lamp" },
    // M14: Close Snow Cliff Gate (timed past Snowball Chute!)
    { id: "l5_cornice_barrier", missionId: 14, priorityFirst: true, order: 1, x: 1180, y: 840, texture: "lever_switch", doneTexture: "gate_button", verb: "Close Gate", label: "Snow Cliff Gate", doneToast: "Cliff Gate closed — duck into Stone Shelters when Snowball Chutes glow, then open Crystal Cave!" },
    // M15: Fix the Frozen Sky-Lift Machine (1: Melt Ice -> 2: Fit Gear -> 3: Power On -> Sky Lift Switch)
    {
      id: "l5_machine_melt",
      missionId: 15,
      order: 1,
      x: 1840,
      y: 1120,
      texture: "crystal_machine",
      doneTexture: "crystal_machine_melted",
      requiresFanoos: true,
      requiresItem: "m15_thermal_pack",
      missingItemMsg: "Pick up the Warmth Pack behind Crystal Cave's Warm Cave Secret Wall [F] first!",
      sound: "steam",
      verb: "Melt Ice",
      label: "Sky-Lift Machine (1: Melt Ice)",
      doneToast: "Ice melted! Fit the Drive Gear [E] next!",
    },
    {
      id: "l5_machine_gear",
      missionId: 15,
      order: 2,
      requiresOrder: 2,
      missingOrderMsg: "Melt the ice on the Sky-Lift Machine (Step 1) first!",
      x: 1945,
      y: 1135,
      texture: "brass_gear_block",
      doneTexture: "brass_gear_block",
      sound: "switch",
      verb: "Fit Gear",
      label: "Sky-Lift Machine (2: Fit Gear)",
      doneToast: "Drive Gear fitted! Now turn on power for the Sky-Lift Machine [E]!",
    },
    {
      id: "l5_machine_core",
      missionId: 15,
      order: 3,
      requiresOrder: 3,
      missingOrderMsg: "Fit the Drive Gear on the Sky-Lift Machine (Step 2) first!",
      x: 2040,
      y: 1110,
      texture: "crystal_machine",
      doneTexture: "crystal_machine_lit",
      sound: "beacon",
      verb: "Power On",
      label: "Sky-Lift Machine (3: Power On)",
      doneToast: "Sky-Lift Machine is warm and glowing! Turn on the Sky Lift Switch [E]!",
    },
    {
      id: "l5_skylift_lever",
      missionId: 15,
      order: 4,
      requiresOrder: 4,
      missingOrderMsg: "Finish all 3 Sky-Lift Machine steps first!",
      x: 2120,
      y: 1100,
      texture: "lever_switch",
      requiresItem: "m15_thermal_pack",
      missingItemMsg: "Finish all 3 Sky-Lift Machine steps first!",
      verb: "Start Sky Lift",
      label: "Sky Lift Switch",
      doneToast: "Sky Lift is running — Sky-Terrace Citadel is open!",
    },
  ],

  missionRules: {
    13: { pushBlocks: 1, taskNodes: 1, rewardLanternId: "lantern_13", dialogueKey: "hearths_kindled" },
    14: { taskNodes: 1, valves: 1, frostDoors: 1, pushBlocks: 1, rewardLanternId: "lantern_14" },
    15: { secretWalls: 1, taskNodes: 4, rewardLanternId: "lantern_15" },
  },

  missionItems: [
    { id: "m15_thermal_pack", missionId: 15, kind: "collectible", texture: "crate_stack", x: 2240, y: 500, autoTouch: true, label: "Warmth Pack" },
    { id: "l5_ice_spark_opt", missionId: 0, kind: "optional", texture: "fragment_spark", x: 420, y: 1090, optionalChallengeId: "opt_l5_ice_spark", label: "Outer Ice Ring Spark" },
  ],

  deliveryTargets: [],

  npcs: [
    { id: "npc_nadim_l5", name: "Ranger Nadim · ندیم", x: 1120, y: 940, texture: "npc_worker", dialogueText: "Watch the glowing Snowball Chutes above and duck into Stone Shelters as snowballs roll past! Close the Cliff Gate, open the Hot-Water Tap, melt Crystal Cave [F], and stay warm!" },
  ],

  clues: [
    { id: "m5_barracks_plan", missionId: 13, x: 460, y: 1320, texture: "clue_scroll" },
    { id: "m5a_cocoa_recipe", missionId: 13, x: 740, y: 690, texture: "clue_scroll" },
    { id: "m5_sunken_seal", missionId: 14, x: 1510, y: 840, requiresFanoos: true, texture: "clue_footprint" },
    { id: "m5b_steam_diagram", missionId: 14, x: 1280, y: 1120, texture: "clue_scroll" },
    { id: "m5c_snowball_lanes", missionId: 15, x: 1760, y: 1120, texture: "clue_scroll" },
    { id: "m5c_lift_token", missionId: 15, x: 1960, y: 480, texture: "clue_footprint" },
  ],

  lanterns: [
    { id: "lantern_13", missionId: 13, x: 1180, y: 960, rewardLocked: true },
    { id: "lantern_14", missionId: 14, x: 1560, y: 360, rewardLocked: true },
    { id: "lantern_15", missionId: 15, x: 2180, y: 1100, rewardLocked: true },
  ],

  fragments: [
    { id: "frag_l5_1", x: 380, y: 780 },
    { id: "frag_l5_2", x: 1780, y: 260 },
    { id: "frag_l5_3", x: 2300, y: 680 },
  ],

  coins: [
    { id: "c_l5_1", x: 340, y: 1440 }, { id: "c_l5_2", x: 640, y: 1440 }, { id: "c_l5_3", x: 540, y: 1190 },
    { id: "c_l5_4", x: 800, y: 1190 }, { id: "c_l5_5", x: 1260, y: 1020 }, { id: "c_l5_6", x: 1510, y: 630 },
    { id: "c_l5_7", x: 1850, y: 440 }, { id: "c_l5_8", x: 2240, y: 440 }, { id: "c_l5_9", x: 1940, y: 960 },
    { id: "c_l5_10", x: 2240, y: 1120 },
  ],

  worldEffects: [
    { id: "we_l5_m13_a", missionId: 13, kind: "lamp", x: 670, y: 680, label: "Lodge Door Lamp" },
    { id: "we_l5_m13_b", missionId: 13, kind: "lamp", x: 1070, y: 920, label: "Campfire Lamp" },
    { id: "we_l5_m14_a", missionId: 14, kind: "lamp", x: 1420, y: 440, label: "Crystal Cave Torch West" },
    { id: "we_l5_m14_b", missionId: 14, kind: "lamp", x: 1600, y: 440, label: "Crystal Cave Torch East" },
    { id: "we_l5_m15_a", missionId: 15, kind: "awning", x: 2060, y: 1020, label: "Wind Shelter Tarp" },
    { id: "we_l5_m15_b", missionId: 15, kind: "lamp", x: 2280, y: 1160, label: "Sky Lift Lamp" },
  ],

  chests: [
    { id: "chest_l5_cave", x: 1420, y: 240, coins: 45, label: "Crystal Cave Coin Box" },
    { id: "chest_l5_spring", x: 2270, y: 220, coins: 45, label: "Warm Cave Coin Box" },
  ],

  checkpoints: [
    { id: "l5_cp_trail", x: 260, y: 1460, label: "Cableway Arrival" },
    { id: "l5_cp_camp", x: 1180, y: 1040, label: "Warm Camp" },
  ],

  regionPortals: [
    {
      id: "gate_l5_to_l4",
      x: 110,
      y: 1480,
      targetLevelId: 4,
      targetSpawn: { x: 2320, y: 420 },
      unlockMissionRequired: 0,
      label: "Cableway Down -> Sunset Tidepools",
    },
    {
      id: "gate_l5_to_l6",
      x: 2410,
      y: 1220,
      targetLevelId: 6,
      targetSpawn: { x: 220, y: 1260 },
      unlockMissionRequired: 15,
      label: "Summit Sky Lift -> Sky-Terrace Citadel",
    },
  ],

  signboards: [
    { x: 540, y: 1250, text: "خبردار! درمیان کی پتلی برف سے دور رہیں · Slippery Ice — Stay Off Thin Cracks" },
    { x: 2320, y: 1170, text: "آسمانی قلعہ -> Sky-Terrace Citadel" },
  ],

  stairs: [
    { x: 450, y: 1348, label: "Frozen Lake" },
    { x: 1018, y: 1155, label: "Mountain Camp" },
    { x: 1510, y: 815, label: "Crystal Pass" },
    { x: 1615, y: 1100, label: "Sky-Lift Ridge" },
  ],

  decorProps: [
    { x: 160, y: 1210, texture: "snowdrift_mound" },
    { x: 840, y: 1610, texture: "snowdrift_mound" },
    { x: 1420, y: 1620, texture: "snowdrift_mound" },
    { x: 2290, y: 1480, texture: "snowdrift_mound" },
    { x: 360, y: 240, texture: "snowdrift_mound" },
    { x: 980, y: 220, texture: "snowdrift_mound" },
    { x: 210, y: 1120, texture: "snow_shrub" },
    { x: 890, y: 1310, texture: "snow_shrub" },
    { x: 1360, y: 1300, texture: "snow_shrub" },
    { x: 1710, y: 1440, texture: "snow_shrub" },
    { x: 2410, y: 940, texture: "snow_shrub" },
  ],

  scenery: [
    { x: 220, y: 980, texture: "pine_tree_snow" }, { x: 240, y: 520, texture: "pine_tree_snow" },
    { x: 160, y: 240, texture: "pine_tree_snow" }, { x: 540, y: 180, texture: "pine_tree_snow" },
    { x: 1020, y: 540, texture: "pine_tree_snow" }, { x: 1180, y: 220, texture: "pine_tree_snow" },
    { x: 1960, y: 1480, texture: "pine_tree_snow" }, { x: 2340, y: 1580, texture: "pine_tree_snow" },
    { x: 640, y: 1620, texture: "pine_tree_snow" }, { x: 1420, y: 1360, texture: "snow_boulder" },
    { x: 1760, y: 1080, texture: "snow_boulder" }, { x: 1940, y: 960, texture: "snow_boulder" },
    { x: 2240, y: 820, texture: "snow_boulder" }, { x: 1200, y: 1580, texture: "snow_boulder" },
    { x: 1620, y: 310, texture: "ice_crystal_a" }, { x: 1980, y: 300, texture: "ice_crystal_b" },
    { x: 460, y: 660, texture: "ice_crystal_a" }, { x: 960, y: 660, texture: "ice_crystal_b" },
    { x: 1420, y: 660, texture: "ice_crystal_a" }, { x: 1990, y: 660, texture: "ice_crystal_b" },
    { x: 2270, y: 360, texture: "ice_crystal_a" },
    { x: 350, y: 1360, texture: "frost_lantern_post" },
    { x: 990, y: 1360, texture: "frost_lantern_post" },
    { x: 1680, y: 1340, texture: "frost_lantern_post" },
    { x: 2150, y: 1220, texture: "frost_lantern_post" },
    { x: 510, y: 685, texture: "frost_lantern_post" },
    { x: 1445, y: 790, texture: "frost_lantern_post" },
  ],
};
