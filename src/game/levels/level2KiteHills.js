// Level 2: Whispering Kite Hills ("پتنگ پہاڑیاں") — Breezy Terrace
// 3 Main Missions:
//   Mission 4: Learn to Fly the Kite (Untangle 3 kites, launch Kite [E], fly through 3 Wind Rings & ring Terrace Chime Post)
//   Mission 5: Changing Wind Challenge (Watch Wind Vanes before wind shifts, spin 3 windmills, guide kite through 3 Ridge Rings, warn 2 hikers & raise Safe Flag)
//   Mission 6: Master of Kite Hills (Kite Race through 3 gates + sneak inside Guarded Wood Yard to free Songbirds & take Fake Wood Book)
// 2 Optional Side Challenges (Cliffside Kite Rope Swing, Terrace Vine Shortcut)

export const LEVEL_2_KITE_HILLS = {
  levelId: 2,
  name: "Whispering Kite Hills",
  urduLabel: "پتنگ پہاڑیاں",
  theme: "kite_hills",
  timeOfDay: "afternoon",
  timeLabel: "Breezy Terrace",
  defaultAmbience: "forest",
  defaultZoneName: "Kite Meadow",
  defaultZoneSubtitle: "Open grassy slopes and Kite Breeze Trail",
  worldWidth: 2560,
  worldHeight: 1760,
  spawn: { x: 170, y: 890 },
  missionSpawns: {
    4: { x: 170, y: 890 },
    5: { x: 1050, y: 780 },
    6: { x: 1560, y: 880 },
  },
  ambientDarkness: { active: false, alpha: 0 },

  terrainZones: [
    { x: 0, y: 0, w: 2560, h: 1760, texture: "tile_garden_grass", worldBadge: false, label: "Kite Meadow", subtitle: "Open grassy slopes and Kite Breeze Trail" },
    // Kite Meadow (West Slopes, Kite Breeze Trail, Bamboo Bridge & Vine Shortcut approach)
    { x: 36, y: 36, w: 824, h: 1200, texture: "tile_garden_grass", badgeX: 70, badgeY: 64, label: "Kite Meadow", subtitle: "Open grassy slopes and Kite Breeze Trail" },
    { x: 60, y: 820, w: 820, h: 160, texture: "tile_dirt_path" },
    { x: 350, y: 560, w: 140, h: 270, texture: "tile_dirt_path" },
    // Windmill Fields (Chime Terrace Overlook & Windmill Slope)
    { x: 860, y: 460, w: 620, h: 760, texture: "tile_forest_grass", worldBadge: false, label: "Windmill Fields", subtitle: "Chime Terrace and spinning hill windmills" },
    { x: 860, y: 540, w: 620, h: 620, texture: "tile_upper_terrace", badgeX: 874, badgeY: 552, label: "Windmill Fields", subtitle: "Chime Terrace and spinning hill windmills" },
    // Upper Hill Path (Lookout Ridge Path, Cliff Rope Overlook, Wood Yard Road & South Bridge Approach)
    { x: 860, y: 36, w: 810, h: 430, texture: "tile_mountain_rock", badgeX: 880, badgeY: 62, label: "Upper Hill Path", subtitle: "Uphill windmill ridge, Safe Hill Hut, and Wood Yard road" },
    { x: 1120, y: 200, w: 220, h: 360, texture: "tile_dirt_path" },
    { x: 1320, y: 170, w: 345, h: 140, texture: "tile_dirt_path" },
    { x: 1480, y: 390, w: 1044, h: 838, texture: "tile_forest_grass", worldBadge: false, label: "Upper Hill Path", subtitle: "Uphill windmill ridge, Safe Hill Hut, and Wood Yard road" },
    { x: 1460, y: 780, w: 880, h: 180, texture: "tile_upper_terrace", badgeX: 1474, badgeY: 792, label: "Upper Hill Path", subtitle: "Wood Yard Road and hillside lookout path" },
    { x: 1930, y: 950, w: 160, h: 280, texture: "tile_dirt_path" },
    // Ridge Viewpoint (NE Cliffside Kite Post across the gorge)
    { x: 1860, y: 36, w: 664, h: 350, texture: "tile_mountain_rock", worldBadge: false, label: "Ridge Viewpoint", subtitle: "High cliff overlook catching steady hill winds" },
    { x: 1870, y: 120, w: 510, h: 245, texture: "tile_upper_terrace", badgeX: 1884, badgeY: 132, label: "Ridge Viewpoint", subtitle: "High cliff overlook catching steady hill winds" },
    // River & South Canal Steps
    { x: 36, y: 1240, w: 2488, h: 150, texture: "tile_river_water" },
    { x: 36, y: 1396, w: 2488, h: 328, texture: "tile_garden_grass", worldBadge: false, label: "South Canal Steps", subtitle: "Hillside trail descending toward Lotus Canal" },
    { x: 1780, y: 1405, w: 580, h: 225, texture: "tile_dirt_path", badgeX: 1796, badgeY: 1418, label: "South Canal Steps", subtitle: "Steps leading down to Lotus Canal" },
  ],

  waterZones: [
    { x: 36, y: 1240, w: 2488, h: 150 },
    { x: 1680, y: 100, w: 180, h: 320 },
  ],

  bridges: [
    { id: "l2_bamboo_bridge_1", x: 590, y: 820, w: 180, h: 160, texture: "tile_wood_pier", activeByDefault: true },
    { id: "l2_south_bridge", x: 1920, y: 1228, w: 180, h: 180, texture: "tile_wood_pier", activeByDefault: true },
  ],

  buildings: [
    { id: "b2_lookout_chhaumri", name: "Safe Hill Hut", archStyle: "chhaumri", doorSide: "south", x: 960, y: 170, w: 320, h: 210, roofColor: "#C89F72", roofTrim: "#8B5E34", floorTexture: "tile_interior_floor" },
    { id: "b2_greenhouse", name: "Guarded Wood Yard", archStyle: "workshop_gable", windowLit: true, x: 1680, y: 450, w: 460, h: 320, roofColor: "#6B4A34", roofTrim: "#E8B45B", floorTexture: "tile_interior_floor" },
  ],

  walls: [
    { x: 0, y: 0, w: 2560, h: 36, color: "#4A6F3B" },
    { x: 0, y: 1724, w: 2560, h: 36, color: "#4A6F3B" },
    { x: 0, y: 36, w: 36, h: 1688, color: "#4A6F3B" },
    { x: 2524, y: 36, w: 36, h: 1688, color: "#4A6F3B" },

    // Wood Yard Compound walls (south door x: 1860..1960; enclosed NW secret alcove x: 1700..1990, y: 470..590)
    { x: 1680, y: 450, w: 460, h: 20, color: "#6B4A34" },
    { x: 1680, y: 450, w: 20, h: 320, color: "#6B4A34" },
    { x: 2120, y: 450, w: 20, h: 320, color: "#6B4A34" },
    { x: 1680, y: 750, w: 180, h: 20, color: "#6B4A34" },
    { x: 1960, y: 750, w: 180, h: 20, color: "#6B4A34" },
    { x: 1700, y: 570, w: 60, h: 20, color: "#6B4A34" },
    { x: 1970, y: 470, w: 20, h: 120, color: "#6B4A34" },
  ],

  secretWalls: [
    { id: "l2_vine_wall", x: 1865, y: 580, w: 210, h: 20, color: "#6B4A34", label: "Hidden Wood Wall", missionId: 6 },
  ],

  doors: [
    {
      id: "l2_greenhouse_door",
      x: 1910,
      y: 760,
      w: 100,
      h: 22,
      kind: "vent_door",
      label: "Wood Yard Gate (Pull East Side Latch)",
      missingKeyHint: "Sneak east to the Side Yard Latch [E] beside the yard wall!",
    },
  ],

  // M4: Gentle downhill hill carts (avoidable via rope swing or stepping onto terrace curb)
  trafficHazards: [
    {
      id: "l2_runaway_lower",
      missionId: 4,
      texture: "market_cart",
      gentleOnEasy: true,
      x1: 420,
      y1: 935,
      x2: 960,
      y2: 935,
      speed: 155,
      loop: true,
      hitMsg: "Bumped by a hill cart! Ride high on the Kite Breeze trail or swing with [Q].",
    },
  ],

  telegraphStrikes: [],

  // M4-M6: Shifting Hill Winds + Visible Wind Vanes + Interactive Kite Flying!
  windVanes: [
    { id: "l2_vane_trail", x: 480, y: 800, label: "Trail Wind Vane" },
    { id: "l2_vane_terrace", x: 1120, y: 690, label: "Chime Terrace Vane" },
    { id: "l2_vane_yard", x: 1620, y: 775, label: "Wood Yard Wind Vane" },
  ],

  windGust: {
    missions: [4, 5, 6],
    kiteOnlyWind: true,
    dirX: 0.85,
    dirY: -0.35,
    strength: 175,
    calmMs: 3400,
    shiftIntervalMs: 9200,
    shiftWarnMs: 3500,
    directions: [
      { x: 0.88, y: -0.34, label: "East Wind" },
      { x: -0.82, y: 0.36, label: "West Wind" },
      { x: 0.22, y: -0.94, label: "Upward Hill Wind" },
    ],
  },

  windShelters: [
    { id: "l2_ws_m5_a", x: 1050, y: 740, radius: 66 },
    { id: "l2_ws_m5_b", x: 1240, y: 540, radius: 66 },
    { id: "l2_ws_m6_a", x: 1620, y: 840, radius: 66 },
    { id: "l2_ws_m6_b", x: 2170, y: 720, radius: 66 },
  ],

  kiteCourses: [
    { missionId: 4, launchX: 310, launchY: 890, kiteTexture: "sky_kite_amber", label: "Fly Yellow Kite [E]" },
    { missionId: 5, launchX: 1050, launchY: 750, kiteTexture: "sky_kite_crimson", label: "Fly Red Kite [E]" },
    {
      missionId: 6,
      launchX: 1580,
      launchY: 845,
      kiteTexture: "sky_kite_amber",
      label: "Start Kite Race [E]",
      timedChallenge: {
        label: "Festival Kite Race",
        baseSec: 95,
        timeoutToast: "Kite Race time ran out! Return to the Kite Launch Pad [E] to try again.",
      },
    },
  ],

  kiteRings: [
    // M4: 3 gentle learning rings along Kite Breeze Trail -> Chime Terrace
    { id: "l2_m4_ring_1", missionId: 4, x: 520, y: 855, label: "Breeze Ring #1" },
    { id: "l2_m4_ring_2", missionId: 4, x: 770, y: 855, label: "Bridge Breeze Ring #2" },
    { id: "l2_m4_ring_3", missionId: 4, x: 1010, y: 810, label: "Terrace Ring #3" },

    // M5: 3 shifting-wind ridge rings leading uphill toward Lookout Hut
    { id: "l2_m5_ring_1", missionId: 5, x: 960, y: 650, label: "Ridge Wind Ring #1" },
    { id: "l2_m5_ring_2", missionId: 5, x: 1210, y: 580, label: "Summit Draft Ring #2" },
    { id: "l2_m5_ring_3", missionId: 5, x: 1185, y: 410, label: "Lookout Sky Ring #3" },

    // M6: 3 sequential Kite Festival Race Gates (#1 -> #2 -> #3)
    { id: "l2_m6_ring_1", missionId: 6, sequenceOrder: 1, x: 1755, y: 830, label: "Festival Gate #1" },
    { id: "l2_m6_ring_2", missionId: 6, sequenceOrder: 2, x: 2170, y: 765, label: "Festival Gate #2" },
    { id: "l2_m6_ring_3", missionId: 6, sequenceOrder: 3, x: 1640, y: 785, label: "Festival Gate #3" },
  ],

  // M5: Brushfire Smoke Plumes — stay in clean air!
  smokeZones: [
    { id: "l2_smoke_1", missionId: 5, x: 930, y: 920, radius: 110 },
    { id: "l2_smoke_2", missionId: 5, x: 1170, y: 940, radius: 115 },
    { id: "l2_smoke_3", missionId: 5, x: 1380, y: 910, radius: 110 },
    { id: "l2_smoke_4", missionId: 5, difficultyMin: "hard", x: 1150, y: 750, radius: 90 },
  ],

  fireEmbers: [
    { id: "l2_fire_1", missionId: 5, x: 890, y: 1090 },
    { id: "l2_fire_2", missionId: 5, x: 1050, y: 1130 },
    { id: "l2_fire_3", missionId: 5, x: 1230, y: 1125 },
    { id: "l2_fire_4", missionId: 5, x: 1390, y: 1075 },
  ],

  // M6: Stealth Yard Patrols & Cover Bushes
  coverSpots: [
    { id: "l2_bush_1", x: 1605, y: 760, radius: 42 },
    { id: "l2_bush_2", x: 1755, y: 865, radius: 42 },
    { id: "l2_bush_3", x: 2045, y: 865, radius: 42 },
    { id: "l2_bush_4", x: 1745, y: 665, radius: 40 },
    { id: "l2_bush_5", x: 2050, y: 665, radius: 40 },
  ],

  guards: [
    {
      id: "l2_fire_watch",
      role: "helpful",
      missionId: 5,
      name: "Wind & Fire Watch Guard",
      x: 1120,
      y: 620,
      mood: "determined",
      dialogueText: "Watch the spinning Wind Vanes—they warn you just before the wind changes! Fly your kite through all 3 ridge rings, warn both hikers [E] out of the smoke, and raise the Safe Flag at Safe Hill Hut!",
    },
    {
      id: "l2_logger_guard_ext",
      role: "social",
      missionId: 6,
      name: "Yard Hauler Tariq",
      x: 1910,
      y: 795,
      mood: "worried",
      requiresClueId: "m2c_greenhouse_keynote",
      blockRadius: 48,
      blockZone: { x: 1860, y: 775, w: 100, h: 55 },
      pushBackDir: "down",
      moveAfterResolveX: 1810,
      moveAfterResolveY: 825,
      blockedText: "Hey, only yard workers go past this gate! Nobody here is hiding anything!",
      resolvedText: "Wait—you found that note about fake wood tags? Use the Side Yard Latch [E] on the east wall, I won't stop you!",
    },
    {
      id: "l2_logger_guard_int",
      role: "hostile",
      missionId: 6,
      speed: 78,
      chaseSpeed: 128,
      visionRange: 175,
      fovDeg: 62,
      catchMsg: "Caught inside the Wood Yard! Toss a pebble [Q] to make the guard look away.",
      waypoints: [
        { x: 1745, y: 695 },
        { x: 2055, y: 695 },
        { x: 2055, y: 625 },
        { x: 1745, y: 625 },
      ],
    },
    {
      id: "l2_logger_guard_yard_hard",
      role: "hostile",
      missionId: 6,
      difficultyMin: "hard",
      speed: 82,
      chaseSpeed: 132,
      visionRange: 170,
      fovDeg: 62,
      catchMsg: "Spotted by the side gate! Hide in bushes [Shift] or toss a pebble [Q].",
      waypoints: [
        { x: 2170, y: 790 },
        { x: 2170, y: 620 },
      ],
    },
  ],

  critters: [],
  chimeBells: [],

  grappleRings: [
    { id: "l2_ravine_bypass", missionId: 4, x: 510, y: 785, targetX: 830, targetY: 785, bidirectional: true, skipIfPastX: 840, label: "Swing Over Trail [Q]" },
    { id: "l2_cliff_rope", x: 1620, y: 240, targetX: 1940, targetY: 240, optionalChallengeId: "opt_l2_high_kite", label: "Swing to Cliff Kite Post [Q]" },
    { id: "l2_cliff_rope_back", x: 1890, y: 240, targetX: 1590, targetY: 240, label: "Swing Back [Q]" },
  ],

  shortcutGates: [
    { id: "l2_vine_shortcut", x: 420, y: 610, targetX: 890, targetY: 610, optionalChallengeId: "opt_l2_shortcut", label: "Terrace Vine Shortcut [E]" },
  ],

  pushBlocks: [],

  taskNodes: [
    // M4: Rescue 3 Tangled Kites along trail trees, then ring Terrace Chime Post
    {
      id: "l2_m4_tangled_1",
      missionId: 4,
      order: 1,
      x: 410,
      y: 745,
      texture: "tangled_kite",
      doneTexture: "bloom_garden",
      spawnFloatKite: true,
      sound: "wind",
      verb: "Untangle Kite",
      label: "Tangled Kite #1 (Trail Tree)",
      doneToast: "Untangled Trail Kite #1 — watch it lift into the hill breeze!",
    },
    {
      id: "l2_m4_tangled_2",
      missionId: 4,
      order: 1,
      x: 680,
      y: 735,
      texture: "tangled_kite",
      doneTexture: "bloom_garden",
      spawnFloatKite: true,
      sound: "wind",
      verb: "Untangle Kite",
      label: "Tangled Kite #2 (Wood Bridge)",
      doneToast: "Untangled Bridge Kite #2 — almost all village kites are free!",
    },
    {
      id: "l2_m4_tangled_3",
      missionId: 4,
      order: 1,
      x: 945,
      y: 725,
      texture: "tangled_kite",
      doneTexture: "bloom_garden",
      spawnFloatKite: true,
      sound: "wind",
      verb: "Untangle Kite",
      label: "Tangled Kite #3 (Chime Terrace)",
      doneToast: "All 3 kites untangled! Fly through the 3 Breeze Rings and ring the Terrace Chime Post [E]!",
    },
    {
      id: "l2_kite_post_m4",
      missionId: 4,
      order: 2,
      requiresOrder: 2,
      missingOrderMsg: "Untangle all 3 stuck kites along the trail first!",
      x: 1120,
      y: 745,
      texture: "beacon_post",
      doneTexture: "beacon_post_lit",
      sound: "chime",
      verb: "Ring Chime",
      label: "Terrace Kite Chime Post",
      doneToast: "Kite Chimes sang across Whispering Hills!",
    },
    // M5: Ordered Hill Windmills (#1 -> #2 -> #3), warn both overlook hikers & rally safely upwind
    {
      id: "l2_m5_windmill_1",
      missionId: 5,
      orderGroup: "m5_windmills",
      order: 1,
      x: 940,
      y: 610,
      texture: "hill_windmill_tower",
      doneTexture: "hill_windmill_tower",
      spinWhenDone: true,
      sound: "wind",
      verb: "Spin Windmill #1",
      label: "West Hill Windmill #1",
      doneToast: "Windmill #1 is spinning! Go turn Ridge Peak Windmill #2 next [E].",
    },
    {
      id: "l2_m5_windmill_2",
      missionId: 5,
      orderGroup: "m5_windmills",
      order: 2,
      requiresOrder: 2,
      missingOrderMsg: "Spin West Hill Windmill #1 [E] first!",
      x: 1190,
      y: 520,
      texture: "hill_windmill_tower",
      doneTexture: "hill_windmill_tower",
      spinWhenDone: true,
      sound: "wind",
      verb: "Spin Windmill #2",
      label: "Ridge Peak Windmill #2",
      doneToast: "Windmill #2 is spinning! Go turn Lookout Cliff Windmill #3 next [E].",
    },
    {
      id: "l2_m5_windmill_3",
      missionId: 5,
      orderGroup: "m5_windmills",
      order: 3,
      requiresOrder: 3,
      missingOrderMsg: "Spin Ridge Peak Windmill #2 [E] first!",
      x: 1320,
      y: 360,
      texture: "hill_windmill_tower",
      doneTexture: "hill_windmill_tower",
      spinWhenDone: true,
      sound: "wind",
      verb: "Spin Windmill #3",
      label: "Lookout Cliff Windmill #3",
      doneToast: "All 3 windmills are spinning! Warn both hikers [E] and raise the Safe Flag [E].",
    },
    {
      id: "l2_hiker_west",
      missionId: 5,
      order: 1,
      x: 900,
      y: 845,
      texture: "beacon_post",
      doneTexture: "beacon_post_lit",
      sound: "beacon",
      verb: "Warn Hiker",
      label: "Warn West Hiker",
      doneToast: "West hiker is moving up to clean air!",
    },
    {
      id: "l2_hiker_east",
      missionId: 5,
      order: 1,
      x: 1410,
      y: 825,
      texture: "beacon_post",
      doneTexture: "beacon_post_lit",
      sound: "beacon",
      verb: "Warn Hiker",
      label: "Warn East Hiker",
      doneToast: "East hiker is moving up to clean air!",
    },
    {
      id: "l2_upwind_rally",
      missionId: 5,
      order: 4,
      requiresOrder: 4,
      missingOrderMsg: "Spin all 3 windmills and warn both hikers [E] first!",
      x: 1120,
      y: 315,
      texture: "sluice_gate",
      doneTexture: "sluice_gate_open",
      sound: "chime",
      verb: "Raise Safe Flag",
      label: "Lookout Safe Post",
      doneToast: "Windmills turn and hikers are safe. The Safe Flag flies high!",
    },
    // M6: Unlatch compound door externally + free Yard Songbirds + turn in Book to Ranger Salma
    {
      id: "l2_yard_latch",
      missionId: 6,
      order: 1,
      priorityFirst: true,
      x: 2175,
      y: 685,
      texture: "lever_switch",
      unlocksDoorId: "l2_greenhouse_door",
      verb: "Open Gate",
      label: "Side Yard Latch",
      doneToast: "Yard gate opened — sneak inside, free the Songbirds, and find the Fake Wood Book!",
    },
    {
      id: "l2_yard_birds",
      missionId: 6,
      order: 2,
      x: 2045,
      y: 515,
      texture: "caged_wildlife",
      doneTexture: "bloom_garden",
      sound: "bloom",
      verb: "Free Birds",
      label: "Trapped Songbirds",
      doneToast: "Songbirds freed back into the trees!",
    },
    {
      id: "l2_witness_post",
      missionId: 6,
      order: 3,
      requiresItem: "m6_logging_ledger",
      missingItemMsg: "Shine your Lamp [F] on the hidden wood wall inside the Wood Yard and pick up the Fake Wood Book!",
      x: 1565,
      y: 920,
      texture: "beacon_post",
      doneTexture: "beacon_post_lit",
      sound: "beacon",
      verb: "Give Book",
      label: "Ranger Salma Post",
      doneToast: "Fake Wood Book given to Rangers — Lotus Canal is open!",
    },
  ],

  missionRules: {
    4: { kiteRings: 3, taskNodes: 4, rewardLanternId: "lantern_04" },
    5: { kiteRings: 3, taskNodes: 6, rewardLanternId: "lantern_05", dialogueKey: "chimes_solved" },
    6: { kiteRings: 3, taskNodes: 3, secretWalls: 1, rewardLanternId: "lantern_06", dialogueKey: "greenhouse_healed" },
  },

  missionItems: [
    { id: "m6_logging_ledger", missionId: 6, texture: "clue_scroll", x: 1910, y: 505, label: "Fake Wood Book" },
    { id: "l2_cliff_kite", missionId: 0, kind: "optional", texture: "kite_collectible", x: 2140, y: 230, optionalChallengeId: "opt_l2_high_kite", label: "Cliffside Kite" },
  ],

  deliveryTargets: [],

  npcs: [
    { id: "npc_keeper_l2", name: "Kite Master", x: 355, y: 840, texture: "npc_elder", dialogueText: "Welcome to Whispering Kite Hills! Untangle 3 stuck kites along the trail [E], launch your Yellow Kite [E] through 3 Breeze Rings, and ring the Terrace Chime Post!" },
    { id: "npc_salma_l2", name: "Ranger Salma · سلمیٰ", x: 1545, y: 845, texture: "npc_salma", dialogueText: "Fly the Kite Race through Gates #1, #2, and #3 in order, watch the spinning Wind Vanes, and bring back the Fake Wood Book from inside the Guarded Wood Yard!" },
  ],

  clues: [
    { id: "m2_tariq_testimony", missionId: 4, x: 460, y: 840, texture: "clue_scroll" },
    { id: "m2a_tortoise_clover", missionId: 4, x: 845, y: 805, texture: "clue_footprint" },
    { id: "m2_haveli_mural", missionId: 5, x: 1120, y: 710, requiresFanoos: true, texture: "clue_scroll" },
    { id: "m2b_chime_carving", missionId: 5, x: 1275, y: 760, texture: "clue_scroll" },
    { id: "m2c_greenhouse_keynote", missionId: 6, x: 1700, y: 830, texture: "clue_scroll" },
    { id: "m2c_jasmine_trail", missionId: 6, x: 1775, y: 635, requiresFanoos: true, texture: "clue_footprint" },
  ],

  lanterns: [
    { id: "lantern_04", missionId: 4, x: 1020, y: 920, rewardLocked: true },
    { id: "lantern_05", missionId: 5, x: 1180, y: 420, rewardLocked: true },
    { id: "lantern_06", missionId: 6, x: 1620, y: 920, rewardLocked: true },
  ],

  fragments: [
    { id: "frag_l2_1", x: 2240, y: 240 },
    { id: "frag_l2_2", x: 1120, y: 210 },
    { id: "frag_l2_3", x: 1720, y: 1540 },
  ],

  coins: [
    { id: "c_l2_1", x: 340, y: 890 }, { id: "c_l2_2", x: 460, y: 890 }, { id: "c_l2_3", x: 800, y: 890 },
    { id: "c_l2_4", x: 1020, y: 690 }, { id: "c_l2_5", x: 1200, y: 690 }, { id: "c_l2_6", x: 1350, y: 810 },
    { id: "c_l2_7", x: 1200, y: 460 }, { id: "c_l2_8", x: 1200, y: 340 }, { id: "c_l2_9", x: 2040, y: 220 },
    { id: "c_l2_10", x: 2040, y: 620 }, { id: "c_l2_11", x: 1990, y: 1310 }, { id: "c_l2_12", x: 2080, y: 1500 },
  ],

  worldEffects: [
    { id: "we_l2_m4_a", missionId: 4, kind: "garden", x: 540, y: 770, label: "Trailhead Wildflowers" },
    { id: "we_l2_m4_b", missionId: 4, kind: "garden", x: 740, y: 1020, label: "Switchback Clover Bed" },
    { id: "we_l2_m5_a", missionId: 5, kind: "bunting", x: 1100, y: 580, label: "Lookout Safe Banner West" },
    { id: "we_l2_m5_b", missionId: 5, kind: "bunting", x: 1260, y: 580, label: "Lookout Safe Banner East" },
    { id: "we_l2_m6_a", missionId: 6, kind: "garden", x: 1750, y: 810, label: "Sapling Grove West" },
    { id: "we_l2_m6_b", missionId: 6, kind: "garden", x: 2060, y: 810, label: "Sapling Grove East" },
    { id: "we_l2_m6_c", missionId: 6, kind: "lamp", x: 1910, y: 790, label: "Ranger Outpost Lamp" },
  ],

  chests: [
    { id: "chest_l2_cliff", x: 2290, y: 220, coins: 40, label: "Cliffside Kite Chest" },
    { id: "chest_l2_lookout", x: 1030, y: 260, coins: 30, label: "Lookout Chhaumri Chest" },
  ],

  checkpoints: [
    { id: "l2_cp_west", x: 240, y: 890, label: "Hill Entrance" },
    { id: "l2_cp_terrace", x: 1160, y: 780, label: "Chime Terrace" },
  ],

  regionPortals: [
    {
      id: "gate_l2_to_l1",
      x: 80,
      y: 890,
      targetLevelId: 1,
      targetSpawn: { x: 2350, y: 890 },
      unlockMissionRequired: 0,
      label: "West Path -> Gulzar Village",
    },
    {
      id: "gate_l2_to_l3",
      x: 2240,
      y: 1520,
      targetLevelId: 3,
      targetSpawn: { x: 220, y: 240 },
      unlockMissionRequired: 6,
      label: "South Canal Steps -> Lotus Canal",
    },
  ],

  signboards: [
    { x: 190, y: 800, text: "پتنگ پہاڑیاں · Kite Hills" },
    { x: 2140, y: 1470, text: "کنول نہر -> Lotus Canal" },
  ],

  stairs: [
    { x: 865, y: 880, label: "Windmill Fields" },
    { x: 1220, y: 545, label: "Upper Hill Path" },
    { x: 2010, y: 1408, label: "South Canal Steps" },
  ],

  decorProps: [
    { x: 220, y: 420, texture: "hill_ridge_mound" },
    { x: 640, y: 520, texture: "hill_ridge_mound" },
    { x: 1480, y: 1480, texture: "hill_ridge_mound" },
    { x: 580, y: 1520, texture: "hill_ridge_mound" },
    { x: 210, y: 740, texture: "flower_patch" },
    { x: 480, y: 1030, texture: "flower_patch" },
    { x: 760, y: 740, texture: "flower_patch" },
    { x: 1460, y: 740, texture: "flower_patch" },
    { x: 2260, y: 980, texture: "flower_patch" },
    { x: 1860, y: 1540, texture: "flower_patch" },
    { x: 240, y: 1510, texture: "flower_patch" },
    { x: 1490, y: 740, texture: "festival_bunting" },
  ],

  scenery: [
    { x: 280, y: 640, texture: "pine_tree" }, { x: 520, y: 1080, texture: "pine_tree" },
    { x: 140, y: 260, texture: "pine_tree" }, { x: 640, y: 340, texture: "pine_tree" },
    { x: 1500, y: 360, texture: "pine_tree" }, { x: 2300, y: 620, texture: "pine_tree" },
    { x: 2150, y: 1080, texture: "pine_tree" }, { x: 2410, y: 180, texture: "pine_tree" },
    { x: 220, y: 1560, texture: "pine_tree" }, { x: 860, y: 1560, texture: "pine_tree" },
    { x: 1320, y: 1540, texture: "pine_tree" }, { x: 2380, y: 1580, texture: "pine_tree" },
    { x: 1080, y: 710, texture: "garden_fountain" },
    { x: 1320, y: 740, texture: "village_bench" }, { x: 240, y: 1015, texture: "village_bench" },
    { x: 2240, y: 1390, texture: "village_bench" },
    { x: 340, y: 740, texture: "hill_cairn" }, { x: 1030, y: 410, texture: "hill_cairn" },
    { x: 1440, y: 230, texture: "hill_cairn" }, { x: 1960, y: 145, texture: "hill_cairn" },
    { x: 2360, y: 320, texture: "hill_cairn" }, { x: 1750, y: 1470, texture: "hill_cairn" },
    { x: 420, y: 675, texture: "kite_festival_stand" },
    { x: 1360, y: 600, texture: "kite_festival_stand" },
    { x: 2260, y: 800, texture: "kite_festival_stand" },
    { x: 2040, y: 165, texture: "kite_festival_stand" },
    { x: 780, y: 145, texture: "hill_windmill_tower" },
    { x: 1570, y: 1050, texture: "hill_windmill_tower" },
    { x: 1920, y: 1040, texture: "village_lamp" },
    { x: 1910, y: 1435, texture: "village_lamp" },
  ],
};
