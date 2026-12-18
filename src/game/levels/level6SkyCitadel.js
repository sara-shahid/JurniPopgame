// Level 6: Sky-Terrace Citadel ("آسمانی قلعہ") — Storm-to-Starlight Finale
// 3 Main Missions:
//   Mission 16: First Light Puzzle (Turn Sun Mirrors into the Sky-Bridge Light Target & guide Elder Tariq to the Clinic)
//   Mission 17: Floating Route (Turn off Power Switch, warn family, ride Floating Sky Platforms, clear Clogged Water Drain & push Heavy Roof Weight)
//   Mission 18: Final Crystal Challenge (Turn Summit Sun Mirrors into Light Target, light 3 Sky Lamps, ring Summit Bell & light Grand Festival Wheel)
// 2 Optional Side Challenges (Star Mirror Pool, Outer Tower Sky Bell)

export const LEVEL_6_SKY_CITADEL = {
  levelId: 6,
  name: "Sky-Terrace Citadel",
  urduLabel: "آسمانی قلعہ",
  theme: "sky_citadel",
  timeOfDay: "night",
  timeLabel: "Starlit Citadel",
  defaultAmbience: "night",
  defaultZoneName: "Lower Citadel Garden",
  defaultZoneSubtitle: "Sky-Lift arrival gardens overlooking the moat",
  worldWidth: 2560,
  worldHeight: 1760,
  spawn: { x: 220, y: 1260 },
  missionSpawns: {
    16: { x: 220, y: 1260 },
    17: { x: 960, y: 880 },
    18: { x: 1280, y: 560 },
  },
  ambientDarkness: { active: true, alpha: 0.34 },

  terrainZones: [
    { x: 0, y: 0, w: 2560, h: 1760, texture: "tile_citadel_stone", worldBadge: false, label: "Lower Citadel Garden", subtitle: "Sky-Lift arrival gardens overlooking the moat" },
    // Lower Citadel Garden (South-West Sky-Lift Arrival Terrace & Garden Parterres)
    { x: 36, y: 1168, w: 920, h: 556, texture: "tile_citadel_stone", worldBadge: false, label: "Lower Citadel Garden", subtitle: "Sky-Lift arrival gardens overlooking the moat" },
    { x: 140, y: 1170, w: 680, h: 420, texture: "tile_upper_terrace", badgeX: 156, badgeY: 1182, label: "Lower Citadel Garden", subtitle: "Sky-Lift arrival gardens overlooking the moat" },
    { x: 170, y: 1405, w: 620, h: 155, texture: "tile_garden_grass" },
    // South Wind Terrace (South-East Water Drain & Roof Weight Terrace)
    { x: 1200, y: 1168, w: 1324, h: 556, texture: "tile_citadel_stone", worldBadge: false, label: "South Wind Terrace", subtitle: "Breezy south battlements and water drain channel" },
    { x: 1240, y: 1180, w: 960, h: 420, texture: "tile_upper_terrace", badgeX: 1256, badgeY: 1192, label: "South Wind Terrace", subtitle: "Breezy south battlements and water drain channel" },
    // Starlit reflecting sky moat separating South Approach from Mosaic Courtyard
    { x: 36, y: 1020, w: 2488, h: 140, texture: "tile_canal_water", badgeX: 60, badgeY: 1032, label: "Starlight Sky Moat", subtitle: "Reflecting sky water crossed by floating platforms" },
    // Sky Bridge Span (crossing the central Starlight Sky Moat)
    { x: 1140, y: 990, w: 280, h: 196, texture: "tile_canal_water", worldBadge: false, label: "Sky Bridge", subtitle: "Sun-lit bridge across the Starlight Sky Moat" },
    // West & East Wing Terraces
    { x: 160, y: 520, w: 560, h: 460, texture: "tile_citadel_stone", badgeX: 176, badgeY: 532, label: "West Shelter Terrace", subtitle: "West stone terrace, breaker box, and family shelter" },
    { x: 1840, y: 520, w: 580, h: 460, texture: "tile_citadel_stone", badgeX: 1856, badgeY: 532, label: "East Kite Terrace", subtitle: "East terrace leading to Outer Tower Sky Bell" },
    // Mosaic Courtyard (Central Citadel Plaza, Sun Mirrors, Fountain & Clinic)
    { x: 740, y: 520, w: 1080, h: 480, texture: "tile_upper_terrace", badgeX: 756, badgeY: 532, label: "Mosaic Courtyard", subtitle: "Star mosaic plaza, Sun Mirrors, and Sanctuary Clinic" },
    { x: 820, y: 570, w: 240, h: 130, texture: "tile_garden_grass" },
    { x: 1500, y: 570, w: 240, h: 130, texture: "tile_garden_grass" },
    // Connecting Grand Stairway between Mosaic Courtyard & Upper Terrace
    { x: 1210, y: 492, w: 140, h: 44, texture: "tile_upper_terrace" },
    // Upper Terrace (Grand Festival Summit & Outer Bell Spire)
    { x: 940, y: 120, w: 680, h: 380, texture: "tile_upper_terrace", badgeX: 956, badgeY: 132, label: "Upper Terrace", subtitle: "Grand Festival summit and Starlight Wheel" },
    { x: 2040, y: 120, w: 320, h: 210, texture: "tile_upper_terrace", badgeX: 2056, badgeY: 132, label: "Upper Terrace", subtitle: "Outer bell spire above East Kite Terrace" },
  ],

  waterZones: [{ x: 36, y: 1020, w: 2488, h: 140 }],

  bridges: [
    { id: "l6_kettle_bridge", x: 1190, y: 1008, w: 180, h: 164, texture: "tile_wood_pier", activeByDefault: false, unlockedByMission: 16 },
    { id: "l6_west_bridge", x: 720, y: 700, w: 60, h: 140, texture: "tile_wood_pier", activeByDefault: true },
    { id: "l6_east_bridge", x: 1780, y: 700, w: 80, h: 140, texture: "tile_wood_pier", activeByDefault: true },
  ],

  // M17 & Exploration: Moving Floating Sky Platforms over the Sky Moat
  floatingPlatforms: [
    { id: "l6_float_west", x1: 880, y1: 995, x2: 880, y2: 1185, speed: 72, w: 108, h: 72, label: "West Floating Sky Platform" },
    { id: "l6_float_mid", x1: 1420, y1: 995, x2: 1420, y2: 1185, speed: 76, w: 108, h: 72, label: "South Terrace Floating Platform" },
    { id: "l6_float_east", x1: 1700, y1: 1185, x2: 1700, y2: 995, speed: 76, w: 108, h: 72, label: "East Floating Sky Platform" },
  ],

  // M16 & M18: Sun Crystal Lights, Sun Mirrors & Light Targets
  crystalEmitters: [
    { id: "l6_m16_emitter", missionId: 16, x: 780, y: 960, dirDeg: 0, label: "Plaza Sun Light" },
    { id: "l6_m18_emitter", missionId: 18, x: 1010, y: 360, dirDeg: 0, label: "Summit Star Light" },
  ],

  sunMirrors: [
    { id: "l6_m16_mirror_1", missionId: 16, x: 960, y: 960, currentDeg: 180, targetDeg: 270, stepDeg: 90, label: "Lower Sun Mirror [E]" },
    { id: "l6_m16_mirror_2", missionId: 16, x: 960, y: 740, currentDeg: 270, targetDeg: 0, stepDeg: 90, label: "Upper Sun Mirror [E]" },
    { id: "l6_m18_mirror_1", missionId: 18, x: 1140, y: 360, currentDeg: 90, targetDeg: 270, stepDeg: 90, label: "West Summit Sun Mirror [E]" },
    { id: "l6_m18_mirror_2", missionId: 18, x: 1140, y: 180, currentDeg: 270, targetDeg: 0, stepDeg: 90, label: "North Summit Sun Mirror [E]" },
  ],

  crystalReceivers: [
    {
      id: "l6_m16_receiver",
      missionId: 16,
      x: 1180,
      y: 740,
      objectiveId: "l6_m16_crystal_lit",
      unlocksBridge: "l6_kettle_bridge",
      label: "Sky-Bridge Light Target",
    },
    {
      id: "l6_m18_receiver",
      missionId: 18,
      x: 1420,
      y: 180,
      objectiveId: "l6_m18_crystal_lit",
      label: "Summit Light Target",
    },
  ],

  grappleRings: [
    { id: "l6_sky_rope_1", missionId: 16, skipIfAboveY: 1010, x: 540, y: 1210, targetX: 540, targetY: 940, label: "Swing Across Sky Moat [Q]" },
    { id: "l6_sky_rope_back", x: 540, y: 970, targetX: 540, targetY: 1230, label: "Swing Back [Q]" },
    { id: "l6_outer_bell_rope", x: 2180, y: 520, targetX: 2180, targetY: 260, optionalChallengeId: "opt_l6_sky_bell", label: "Swing to Outer Sky Bell [Q]" },
    { id: "l6_outer_bell_back", x: 2180, y: 290, targetX: 2180, targetY: 540, label: "Swing Back [Q]" },
  ],

  // Interactive Escort Elder Tariq (M16 — Escort safely across Sky Bridge to Clinic Sanctuary!)
  escortNpc: {
    id: "l6_elder_tariq",
    missionId: 16,
    label: "Elder Tariq",
    texture: "npc_priest",
    x: 310,
    y: 1280,
    goalX: 1195,
    goalY: 755,
    goalLabel: "Guide Elder Tariq to the Clinic",
    goalObjectiveId: "m16_escort_safe",
  },

  // Patrols: M16 Blackout Thief + Scared Helper, M18 Trouble-Maker + Storm Keeper, M17 Helpful Guard
  guards: [
    {
      id: "l6_plaza_guard",
      role: "helpful",
      missionId: 17,
      name: "Plaza Guard Jamil",
      x: 840,
      y: 690,
      mood: "determined",
      dialogueText: "Do NOT step in the live wire puddle west! Turn off the Power Switch [E] north of West Bridge first, then ride the Floating Sky Platforms south to clear the Water Drain!",
    },
    { id: "l6_g16_a", role: "hostile", missionId: 16, x1: 680, y1: 890, x2: 1120, y2: 890, speed: 88, visionRange: 195, visionAngle: 64, chaseSpeed: 158, catchMsg: "Spotted by a blackout thief! Hide behind pillars [Shift] or toss pebbles [Q]." },
    { id: "l6_g16_c", role: "hostile", missionId: 16, difficultyMin: "hard", x1: 420, y1: 860, x2: 650, y2: 860, speed: 86, visionRange: 185, visionAngle: 62, chaseSpeed: 155, catchMsg: "Spotted on West Terrace! Hide behind a pillar [Shift] or toss a pebble [Q]." },
    {
      id: "l6_g16_b",
      role: "social",
      missionId: 16,
      name: "Scared Gate Helper Bilal",
      x: 1230,
      y: 890,
      mood: "worried",
      resolveByTalk: true,
      moveAfterResolveX: 1320,
      moveAfterResolveY: 890,
      blockedText: "The Sky Bridge needs sunlight from the Sun Mirrors! Aim the lower mirror UP and the upper mirror RIGHT into the Light Target!",
      resolvedText: "Aim the Sun Mirrors [E] so the light hits the Sky-Bridge Light Target—then walk Elder Tariq into the Clinic!",
    },
    { id: "l6_g18_a", role: "hostile", missionId: 18, x1: 990, y1: 420, x2: 1190, y2: 420, speed: 98, visionRange: 205, visionAngle: 66, chaseSpeed: 172, catchMsg: "Spotted by a trouble-maker! Hide behind pillars [Shift] and light the Sky Lamps." },
    { id: "l6_g18_east", role: "hostile", missionId: 18, difficultyMin: "hard", x1: 1410, y1: 245, x2: 1550, y2: 430, speed: 96, visionRange: 200, visionAngle: 64, chaseSpeed: 170, catchMsg: "Spotted on East Summit! Hide behind pillars [Shift] between wind gusts." },
    {
      id: "l6_g18_b",
      role: "social",
      missionId: 18,
      name: "Storm Keeper Nadeem",
      x: 1465,
      y: 360,
      mood: "worried",
      resolveByTalk: true,
      moveAfterResolveX: 1555,
      moveAfterResolveY: 420,
      blockedText: "Storm clouds and strong winds knocked out our Summit Sun Mirrors! Take shelter behind stone pillars!",
      resolvedText: "Turn both Summit Sun Mirrors [E] into the Light Target, light all 3 Sky Lamps, ring the Bell, and light the Grand Festival Wheel [F] + [E]!",
    },
  ],

  coverSpots: [
    { id: "l6_cov_1", x: 760, y: 950, radius: 52 },
    { id: "l6_cov_2", x: 1020, y: 950, radius: 52 },
    { id: "l6_cov_3", x: 1390, y: 840, radius: 52 },
    { id: "l6_cov_4", x: 1020, y: 360, radius: 54 },
    { id: "l6_cov_5", x: 1540, y: 450, radius: 54 },
  ],

  // Zero random debris! Storm-cloud lightning ONLY on Mission 18 Summit Climax (overhead storm clouds visibly rendered!)
  telegraphStrikes: [
    { id: "l6_lightning_m18", missionId: 18, kind: "lightning", x: 1280, y: 340, spread: 190, radius: 42, triggerRadius: 340, intervalMs: 2600 },
  ],

  // Downed Wire Electric Puddle guarding West Shelter Terrace (M17 — shut exterior Breaker Box FIRST!)
  electricPuddles: [
    { id: "l6_wire_puddle", missionId: 17, x: 520, y: 740, w: 120, h: 110, breakerTaskId: "l6_breaker_box" },
  ],

  // Flooded South Terrace Current visibly cleared to dry stone bed once l6_storm_drain is unjammed (M17)
  currentZones: [
    {
      id: "l6_drain_flood",
      missionId: 17,
      stopWhenTaskDone: "l6_storm_drain",
      drawDryBed: true,
      x: 1360,
      y: 1260,
      w: 320,
      h: 180,
      vx: -110,
      vy: 18,
      label: "Water Drain Channel",
    },
  ],

  // Summit Strong Winds & Shelters (M18)
  windGust: {
    missions: [18],
    dirX: 1,
    dirY: 0.15,
    strength: 205,
    calmMs: 3900,
    shiftIntervalMs: 10500,
    shiftWarnMs: 3200,
    directions: [
      { x: 0.96, y: 0.18, label: "East Storm Wind" },
      { x: -0.94, y: 0.22, label: "West Storm Wind" },
    ],
  },
  windShelters: [
    { id: "l6_ws_1", x: 1020, y: 360, radius: 60 },
    { id: "l6_ws_2", x: 1540, y: 360, radius: 60 },
    { id: "l6_ws_3", x: 1280, y: 280, radius: 64 },
  ],

  // Outer Tower Bell Optional Challenge
  chimeBells: [
    { id: "l6_outer_sky_bell", missionId: 0, x: 2180, y: 210, toneIndex: 3, optionalChallengeId: "opt_l6_sky_bell", label: "Outer Tower Sky Bell" },
  ],

  windStreams: [],
  windmillParts: [],

  // M17: Heavy Roof Weight on South Wind Terrace
  pushBlocks: [
    {
      id: "l6_south_gear_block",
      missionId: 17,
      x: 1500,
      y: 1380,
      targetX: 1640,
      targetY: 1380,
      texture: "brass_gear_block",
      snapRadius: 30,
      sound: "pinwheel",
      label: "Heavy Roof Weight",
      placedToast: "Roof tied down safely against the strong wind!",
    },
  ],

  // Star Reflection Pool Optional Challenge
  sundialSecrets: [
    { id: "l6_star_pool", x: 1280, y: 760, optionalChallengeId: "opt_l6_star_pool", label: "Mirror Star Pool (Shine Lamp [F])" },
  ],

  // Grand Festival Wheel (M18)
  festivalHub: {
    id: "l6_summit_hub",
    missionId: 18,
    x: 1280,
    y: 280,
    requiresWindmills: 0,
    requiresFanoos: true,
    label: "Light Grand Festival Wheel [E] (With Lamp [F])",
    rewardLanternId: "lantern_18",
  },

  walls: [
    { x: 0, y: 0, w: 2560, h: 36, color: "#1B283C" },
    { x: 0, y: 1724, w: 2560, h: 36, color: "#1B283C" },
    { x: 0, y: 36, w: 36, h: 1688, color: "#1B283C" },
    { x: 2524, y: 36, w: 36, h: 1688, color: "#1B283C" },
  ],

  secretWalls: [],
  doors: [],

  taskNodes: [
    // M17: Storm Rescue (turn off Power Switch BEFORE West Shelter puddle + warn family + clear Clogged Water Drain + alert east terrace)
    { id: "l6_breaker_box", missionId: 17, priorityFirst: true, order: 1, x: 650, y: 610, texture: "breaker_box", sound: "switch", verb: "Turn Off Power", label: "Power Switch", doneToast: "Power is off! The West Terrace puddle is safe to walk across now!" },
    { id: "l6_plaza_family", missionId: 17, order: 2, requiresTaskId: "l6_breaker_box", missingTaskMsg: "Turn off the Power Switch [E] first before stepping near the live wire!", x: 340, y: 740, texture: "checkpoint_brazier", doneTexture: "hearth_brazier_lit", sound: "beacon", verb: "Warn Family", label: "West Shelter Family", doneToast: "West Terrace family is safe indoors! Ride a Floating Sky Platform south next!" },
    { id: "l6_storm_drain", missionId: 17, order: 3, x: 1580, y: 1320, texture: "storm_drain_grate", sound: "water", verb: "Clear Drain", label: "Clogged Water Drain", doneToast: "Water Drain cleared — flood water drains away!" },
    { id: "l6_east_awning_warn", missionId: 17, order: 4, x: 2040, y: 740, texture: "chime_bell", pebbleTrigger: true, sound: "chime", verb: "Ring Alert", label: "East Terrace Alert", doneToast: "East Terrace warned ahead of the wind!" },

    // M18: Light all 3 outer Summit Sky Lamps, ring Summit Bell, aim Summit Sun Mirrors, then light Grand Festival Wheel!
    { id: "l6_beacon_1", missionId: 18, order: 1, x: 990, y: 225, texture: "star_beacon", doneTexture: "star_beacon_lit", sound: "beacon", verb: "Light Lamp", label: "West Sky Lamp", doneToast: "West Summit Sky Lamp lit!" },
    { id: "l6_beacon_2", missionId: 18, order: 1, x: 1570, y: 225, texture: "star_beacon", doneTexture: "star_beacon_lit", sound: "beacon", verb: "Light Lamp", label: "East Sky Lamp", doneToast: "East Summit Sky Lamp lit!" },
    { id: "l6_beacon_3", missionId: 18, order: 1, x: 1280, y: 155, texture: "star_beacon", doneTexture: "star_beacon_lit", sound: "beacon", verb: "Light Lamp", label: "North Sky Lamp", doneToast: "North Summit Sky Lamp lit!" },
    { id: "l6_summit_bell", missionId: 18, order: 2, requiresOrder: 2, missingOrderMsg: "Light all 3 Summit Sky Lamps first!", x: 1280, y: 410, texture: "chime_bell", pebbleTrigger: true, sound: "chime", verb: "Ring Bell", label: "Summit Bell", doneToast: "Bell rang! Aim both Summit Sun Mirrors [E] into the Light Target and hold Lamp [F] at the Grand Festival Wheel [E]!" },
  ],

  missionRules: {
    16: { crystalReceivers: 1, escortSafe: true, rewardLanternId: "lantern_16" },
    17: { taskNodes: 4, pushBlocks: 1, rewardLanternId: "lantern_17", dialogueKey: "windmills_powered" },
    // M18 uses Festival Wheel trigger which verifies m18 crystalReceivers + taskNodes + Fanoos!
  },

  missionItems: [],
  deliveryTargets: [],

  npcs: [
    { id: "npc_citadel_elder", name: "Main Plaza Keeper · قلعہ دار", x: 1180, y: 600, texture: "npc_priest", dialogueText: "Turn the Sun Mirrors [E] to lower the Sky Bridge for Elder Tariq, ride the Floating Sky Platforms to fix the Power Switch and Water Drain, then aim the Summit Sun Mirrors and light the Sky Lamps!" },
  ],

  clues: [
    { id: "m6_archive_scroll", missionId: 16, x: 340, y: 1320, texture: "clue_scroll" },
    { id: "m6a_bell_echo", missionId: 16, x: 640, y: 940, texture: "clue_scroll" },
    { id: "m6_citadel_mosaic", missionId: 17, x: 700, y: 660, texture: "clue_scroll" },
    { id: "m6b_windmill_order", missionId: 17, x: 1880, y: 740, requiresFanoos: true, texture: "clue_footprint" },
    { id: "m6c_festival_song", missionId: 18, x: 1280, y: 455, texture: "clue_scroll" },
    { id: "m6c_valley_beacon", missionId: 18, x: 1380, y: 310, texture: "clue_scroll" },
  ],

  lanterns: [
    { id: "lantern_16", missionId: 16, x: 1195, y: 810, rewardLocked: true },
    { id: "lantern_17", missionId: 17, x: 1280, y: 660, rewardLocked: true },
    { id: "lantern_18", missionId: 18, x: 1280, y: 340, rewardLocked: true },
  ],

  fragments: [
    { id: "frag_l6_1", x: 320, y: 620 },
    { id: "frag_l6_2", x: 2220, y: 640 },
    { id: "frag_l6_3", x: 1020, y: 240 },
  ],

  coins: [
    { id: "c_l6_1", x: 360, y: 1260 }, { id: "c_l6_2", x: 540, y: 800 }, { id: "c_l6_3", x: 960, y: 760 },
    { id: "c_l6_4", x: 1160, y: 760 }, { id: "c_l6_5", x: 1460, y: 760 }, { id: "c_l6_6", x: 1980, y: 740 },
    { id: "c_l6_7", x: 1480, y: 1380 }, { id: "c_l6_8", x: 1280, y: 480 }, { id: "c_l6_9", x: 1120, y: 260 },
    { id: "c_l6_10", x: 1440, y: 260 }, { id: "c_l6_swim1", x: 1940, y: 1090 }, { id: "c_l6_swim2", x: 860, y: 1090 },
  ],

  worldEffects: [
    { id: "we_l6_m16_a", missionId: 16, kind: "lamp", x: 1120, y: 700, label: "Clinic Gate Lamp West" },
    { id: "we_l6_m16_b", missionId: 16, kind: "lamp", x: 1270, y: 700, label: "Clinic Gate Lamp East" },
    { id: "we_l6_m17_a", missionId: 17, kind: "bunting", x: 1160, y: 560, label: "Main Plaza Bunting West" },
    { id: "we_l6_m17_b", missionId: 17, kind: "bunting", x: 1400, y: 560, label: "Main Plaza Bunting East" },
    { id: "we_l6_m18_a", missionId: 18, kind: "bunting", x: 1140, y: 180, label: "Summit Festival Canopy West" },
    { id: "we_l6_m18_b", missionId: 18, kind: "bunting", x: 1420, y: 180, label: "Summit Festival Canopy East" },
    { id: "we_l6_m18_c", missionId: 18, kind: "lamp", x: 1100, y: 290, label: "Festival Summit Torch West" },
    { id: "we_l6_m18_d", missionId: 18, kind: "lamp", x: 1460, y: 290, label: "Festival Summit Torch East" },
  ],

  chests: [
    { id: "chest_l6_outer", x: 2270, y: 210, coins: 50, label: "Outer Spire Treasure" },
    { id: "chest_l6_west", x: 260, y: 600, coins: 45, label: "West Citadel Chest" },
  ],

  checkpoints: [
    { id: "l6_cp_lift", x: 260, y: 1260, label: "Sky-Lift Arrival" },
    { id: "l6_cp_plaza", x: 1280, y: 700, label: "Main Plaza" },
  ],

  regionPortals: [
    {
      id: "gate_l6_to_l5",
      x: 110,
      y: 1260,
      targetLevelId: 5,
      targetSpawn: { x: 2300, y: 1220 },
      unlockMissionRequired: 0,
      label: "Downhill Sky Lift -> Crystal Frost Ridge",
    },
    {
      id: "gate_l6_to_l1",
      x: 1520,
      y: 260,
      targetLevelId: 1,
      targetSpawn: { x: 1180, y: 920 },
      unlockMissionRequired: 18,
      label: "Festival Balloon Express -> Gulzar Village",
    },
  ],

  signboards: [
    { x: 1280, y: 540, text: "روشنیوں کا میلہ · Valley Sanctuary & Starlight" },
  ],

  stairs: [
    { x: 1280, y: 510, label: "Upper Terrace" },
    { x: 1280, y: 1002, label: "Sky Bridge" },
    { x: 1280, y: 1176, label: "Sky Bridge" },
  ],

  decorProps: [
    { x: 240, y: 1475, texture: "flower_patch" },
    { x: 480, y: 1475, texture: "flower_patch" },
    { x: 710, y: 1475, texture: "flower_patch" },
    { x: 930, y: 635, texture: "flower_patch" },
    { x: 1630, y: 635, texture: "flower_patch" },
    { x: 1960, y: 1470, texture: "flower_patch" },
    { x: 1280, y: 1420, texture: "citadel_mosaic_medallion" },
    { x: 1890, y: 1380, texture: "citadel_mosaic_medallion" },
    { x: 2040, y: 740, texture: "citadel_mosaic_medallion" },
    { x: 410, y: 740, texture: "citadel_mosaic_medallion" },
  ],

  scenery: [
    { x: 1280, y: 760, texture: "garden_fountain" }, { x: 960, y: 580, texture: "village_lamp" },
    { x: 1600, y: 580, texture: "village_lamp" }, { x: 1020, y: 360, texture: "citadel_arch_pillar" },
    { x: 1540, y: 360, texture: "citadel_arch_pillar" }, { x: 1280, y: 280, texture: "windmill_hub" },
    { x: 240, y: 1200, texture: "citadel_brazier" }, { x: 740, y: 1200, texture: "citadel_brazier" },
    { x: 840, y: 550, texture: "citadel_brazier" }, { x: 1720, y: 550, texture: "citadel_brazier" },
    { x: 1270, y: 1220, texture: "citadel_brazier" }, { x: 2140, y: 1220, texture: "citadel_brazier" },
    { x: 1890, y: 600, texture: "village_lamp" }, { x: 2290, y: 600, texture: "village_lamp" },
    { x: 380, y: 1210, texture: "village_lamp" }, { x: 610, y: 1540, texture: "village_lamp" },
    { x: 990, y: 145, texture: "citadel_arch_pillar" }, { x: 1570, y: 145, texture: "citadel_arch_pillar" },
    { x: 780, y: 970, texture: "citadel_arch_pillar" }, { x: 1780, y: 970, texture: "citadel_arch_pillar" },
    { x: 220, y: 1525, texture: "olive_tree" }, { x: 740, y: 1525, texture: "olive_tree" },
    { x: 860, y: 605, texture: "gulzar_planter" }, { x: 1690, y: 605, texture: "gulzar_planter" },
    { x: 480, y: 1220, texture: "village_bench" }, { x: 1420, y: 605, texture: "village_bench" },
  ],
};
