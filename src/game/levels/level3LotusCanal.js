// Level 3: Lotus Canal & Giant Orchard ("کنول نہر اور آم باغ") — Golden Afternoon
// 3 Main Missions:
//   Mission 7: Floating Lily Path (Ride giant lily pads & logs across the canal, seal 2 broken banks, tie the Ferry Rope & pull both Bridge Winches)
//   Mission 8: Clean the Canal (Turn West Water Gate, bloom 3 Night-Lotus buds [F], save 3 ducklings, grab Purple Water Sample, shut Dirty Pipe & open Clean Water Gate)
//   Mission 9: Mango Watering Run (Open East Canal Water Gate, fill 3 Mango Watering Channels, guide 2 Wild Boars onto clover [Q] & ring All-Clear)
// 2 Optional Side Challenges (Otter Dock Bell, Hidden Lotus Shrine)

export const LEVEL_3_LOTUS_CANAL = {
  levelId: 3,
  name: "Lotus Canal & Giant Orchard",
  urduLabel: "کنول نہر اور آم باغ",
  theme: "lotus_canal",
  timeOfDay: "golden",
  timeLabel: "Golden Afternoon",
  defaultAmbience: "river",
  defaultZoneName: "Lotus Canal Bank",
  defaultZoneSubtitle: "Ferry dock, wooden piers, and Night-Lotus steps",
  worldWidth: 2560,
  worldHeight: 1760,
  spawn: { x: 220, y: 260 },
  missionSpawns: {
    7: { x: 220, y: 260 },
    8: { x: 450, y: 920 },
    9: { x: 1180, y: 620 },
  },
  ambientDarkness: { active: false, alpha: 0 },

  terrainZones: [
    { x: 0, y: 0, w: 2560, h: 1760, texture: "tile_garden_grass", worldBadge: false, label: "Lotus Canal Bank", subtitle: "Ferry dock, wooden piers, and Night-Lotus steps" },
    // West Bank: Lotus Canal Bank (Ferry Dock, North Bridge landing, Night-Lotus Steps & Shrine Bank)
    { x: 36, y: 36, w: 484, h: 1688, texture: "tile_garden_grass", worldBadge: false, label: "Lotus Canal Bank", subtitle: "Ferry dock, wooden piers, and Night-Lotus steps" },
    { x: 120, y: 140, w: 392, h: 1440, texture: "tile_dirt_path", badgeX: 140, badgeY: 160, label: "Lotus Canal Bank", subtitle: "Ferry dock, wooden piers, and Night-Lotus steps" },
    { x: 360, y: 810, w: 152, h: 210, texture: "tile_oldtown_cobble" },
    { x: 200, y: 1380, w: 312, h: 180, texture: "tile_oldtown_cobble" },
    // Center Island: Water Garden (Duckling Nest, Lotus Sanctuary & Clean Water Gates)
    { x: 840, y: 36, w: 520, h: 1688, texture: "tile_garden_grass", worldBadge: false, label: "Water Garden", subtitle: "Lotus Island sanctuary, duckling nest, and water gates" },
    { x: 860, y: 260, w: 480, h: 1220, texture: "tile_upper_terrace", badgeX: 874, badgeY: 274, label: "Water Garden", subtitle: "Lotus Island sanctuary, duckling nest, and water gates" },
    { x: 960, y: 1260, w: 320, h: 200, texture: "tile_garden_grass" },
    // East North & Central: Giant Mango Orchard
    { x: 1660, y: 36, w: 864, h: 1100, texture: "tile_forest_grass", badgeX: 1690, badgeY: 64, label: "Giant Mango Orchard", subtitle: "Shaded mango groves and watering channels" },
    { x: 1700, y: 420, w: 680, h: 240, texture: "tile_dirt_path" },
    { x: 1720, y: 780, w: 640, h: 350, texture: "tile_dirt_path" },
    // East South: Orchard Courtyard (Bano's Mango Stand, Otter Chime & Sunset Pier)
    { x: 1660, y: 1136, w: 864, h: 588, texture: "tile_garden_grass", worldBadge: false, label: "Orchard Courtyard", subtitle: "Bano's mango stand, otter chime, and Sunset Pier" },
    { x: 1720, y: 1160, w: 660, h: 340, texture: "tile_oldtown_cobble", badgeX: 1736, badgeY: 1172, label: "Orchard Courtyard", subtitle: "Bano's mango stand, otter chime, and Sunset Pier" },
    { x: 2240, y: 1380, w: 220, h: 130, texture: "tile_wood_pier" },
    // Wide turquoise canals dividing West Bank, Water Garden Island, and Giant Mango Orchard
    { x: 520, y: 36, w: 320, h: 1688, texture: "tile_canal_water", worldBadge: false },
    { x: 1360, y: 36, w: 300, h: 1688, texture: "tile_canal_water", worldBadge: false },
  ],

  waterZones: [
    { x: 520, y: 36, w: 320, h: 1688 },
    { x: 1360, y: 36, w: 300, h: 1688 },
  ],

  bridges: [
    { id: "l3_north_sluice_bridge", x: 510, y: 260, w: 340, h: 120, texture: "tile_wood_pier", activeByDefault: false, unlockedByLever: "l3_sluice_lever", unlockedByMission: 7 },
  ],

  // Moving Giant Lily Pads & Ferry Rafts strictly inside rendered Canal Water!
  ferryRafts: [
    { id: "l3_raft_west", x1: 565, y1: 460, x2: 795, y2: 460, speed: 95, texture: "giant_lily_pad", label: "Giant West Lily Pad" },
    { id: "l3_raft_east", x1: 1405, y1: 520, x2: 1615, y2: 520, speed: 95, texture: "giant_lily_pad", label: "Giant Orchard Lily Pad" },
  ],

  driftingLogs: [
    { id: "l3_log_west", x1: 795, y1: 635, x2: 565, y2: 635, speed: 86, startProgress: 0.35 },
    { id: "l3_log_east", x1: 1615, y1: 690, x2: 1405, y2: 690, speed: 92, startProgress: 0.5 },
  ],

  // Strict Visual Cause-and-Effect: 100% of currentZones lie strictly inside rendered canal water (x: 520..840 and x: 1360..1660)
  currentZones: [
    { id: "l3_canal_current_w", missionId: 7, x: 520, y: 400, w: 320, h: 360, vx: 0, vy: 82, label: "West Canal Current" },
    { id: "l3_canal_current_e", missionId: 7, x: 1360, y: 420, w: 300, h: 360, vx: 0, vy: 88, label: "East Canal Current" },
    // M8: West canal surge stopped by turning Canal Gate Wheel #1; East clean flush stream opened by Gate Wheel #2!
    {
      id: "l3_m8_canal_rush_w",
      missionId: 8,
      stopWhenTaskDone: "l3_canal_gate_w",
      drawDryBed: true,
      x: 520,
      y: 835,
      w: 320,
      h: 205,
      vx: 0,
      vy: 112,
      label: "Canal Surge (Close Gate Wheel)",
    },
    {
      id: "l3_m8_flush_channel",
      missionId: 8,
      startWhenTaskDone: "l3_canal_gate_e",
      drawDryBed: true,
      x: 1360,
      y: 795,
      w: 300,
      h: 225,
      vx: 0,
      vy: 75,
      label: "Clean Flush Channel",
    },
    // M9: East Canal gate surge cleared by turning l3_canal_gate_m9
    {
      id: "l3_m9_east_surge",
      missionId: 9,
      stopWhenTaskDone: "l3_canal_gate_m9",
      drawDryBed: true,
      x: 1360,
      y: 445,
      w: 300,
      h: 265,
      vx: 0,
      vy: 105,
      label: "East Canal Surge",
    },
  ],

  // Shy Night-Lotus buds that bloom into walkable lily pads via Fanoos [F] (Mission 8 + Optional Shrine)
  lotusNodes: [
    { id: "l3_lotus_1", missionId: 8, x: 585, y: 920, radius: 46, label: "Night-Lotus Bud #1" },
    { id: "l3_lotus_2", missionId: 8, x: 680, y: 920, radius: 46, label: "Night-Lotus Bud #2" },
    { id: "l3_lotus_3", missionId: 8, x: 775, y: 920, radius: 46, label: "Night-Lotus Bud #3" },
    { id: "l3_lotus_4", missionId: 0, x: 1425, y: 960, radius: 46, label: "Orchard Lotus #1" },
    { id: "l3_lotus_5", missionId: 0, x: 1515, y: 960, radius: 46, label: "Orchard Lotus #2" },
    { id: "l3_lotus_6", missionId: 0, x: 1600, y: 960, radius: 46, label: "Orchard Lotus #3" },
    { id: "l3_lotus_opt_1", missionId: 0, x: 590, y: 1460, radius: 46, optionalChallengeId: "opt_l3_lotus_shrine", label: "Shrine Lotus #1" },
    { id: "l3_lotus_opt_2", missionId: 0, x: 685, y: 1460, radius: 46, optionalChallengeId: "opt_l3_lotus_shrine", label: "Shrine Lotus #2" },
    { id: "l3_lotus_opt_3", missionId: 0, x: 780, y: 1460, radius: 46, optionalChallengeId: "opt_l3_lotus_shrine", label: "Shrine Lotus #3" },
  ],

  levers: [
    { id: "l3_sluice_lever", missionId: 7, x: 930, y: 310, requiresTaskId: "l3_stranded_ferry", missingTaskMsg: "Tie the Ferry Rope [E] on Lotus Island first!", unlocksBridge: "l3_north_sluice_bridge", label: "Island Bridge Winch #1 [E]" },
    { id: "l3_sluice_lever_east", missionId: 7, x: 1760, y: 520, requiresTaskId: "l3_stranded_ferry", missingTaskMsg: "Tie the Ferry Rope [E] on Lotus Island first!", unlocksBridge: "l3_north_sluice_bridge", label: "Orchard Bridge Winch #2 [E]" },
  ],

  // M8: Dirty Dye Guard Patrol, Cover Bushes & Metal Traps on Lotus Island
  coverSpots: [
    { id: "l3_bush_1", x: 905, y: 830, radius: 42 },
    { id: "l3_bush_2", x: 1090, y: 745, radius: 42 },
    { id: "l3_bush_3", x: 1245, y: 990, radius: 42 },
    { id: "l3_bush_4", x: 935, y: 1060, radius: 42 },
  ],

  guards: [
    {
      id: "l3_dock_guard",
      role: "concerned",
      missionId: 7,
      name: "Dock Guard Kareem",
      x: 475,
      y: 315,
      blockRadius: 44,
      blockZone: { x: 480, y: 255, w: 45, h: 125 },
      pushBackDir: "left",
      requiresTaskId: "l3_stranded_ferry",
      autoResolveWhenTaskDone: "l3_stranded_ferry",
      moveAfterResolveX: 470,
      moveAfterResolveY: 220,
      blockedText: "Strong waves shook the North Bridge! Ride the Giant Lily Pad south or swim across to Lotus Island and tie the Ferry Rope [E] first!",
      resolvedText: "Ferry rope is tied! Pull both Bridge Winches [E] to lock the North Bridge!",
    },
    {
      id: "l3_dumper_1",
      role: "social",
      missionId: 8,
      name: "Factory Worker Kamran",
      x: 1095,
      y: 745,
      mood: "worried",
      requiresItem: "m8_dye_sample",
      blockRadius: 44,
      blockZone: { x: 1045, y: 690, w: 110, h: 60 },
      pushBackDir: "down",
      moveAfterResolveX: 980,
      moveAfterResolveY: 755,
      blockedText: "Our dye shop isn't hurting Lotus Pond! Don't touch that pipe valve without proof!",
      resolvedText: "That water bottle is dark purple... Okay, shut off that dirty pipe [E], then open the Clean Water Gate east!",
    },
    {
      id: "l3_dumper_2",
      role: "hostile",
      missionId: 8,
      speed: 84,
      chaseSpeed: 134,
      visionRange: 185,
      fovDeg: 64,
      catchMsg: "Spotted near the barrels! Turn your Lamp [F] OFF after opening the lotus pads.",
      waypoints: [
        { x: 1230, y: 920 },
        { x: 1165, y: 1030 },
        { x: 970, y: 1020 },
      ],
    },
  ],

  snareTraps: [
    { id: "l3_lagoon_trap_1", missionId: 8, x: 955, y: 975 },
    { id: "l3_lagoon_trap_2", missionId: 8, x: 1205, y: 845 },
    { id: "l3_lagoon_trap_3", missionId: 8, difficultyMin: "hard", x: 1120, y: 985 },
  ],

  // M9: Startled Wild Boars blocking the Orchard trails (peacefully lured to clover via [Q]!)
  boars: [
    {
      id: "l3_boar_north",
      missionId: 9,
      x: 1960,
      y: 710,
      baitX: 2210,
      baitY: 640,
      aggroRadius: 175,
      label: "North Grove Wild Boar",
    },
    {
      id: "l3_boar_south",
      missionId: 9,
      x: 2020,
      y: 970,
      baitX: 2260,
      baitY: 940,
      aggroRadius: 175,
      label: "Orchard Slope Wild Boar",
    },
  ],

  telegraphStrikes: [],
  rollingHazards: [],

  // Playful River Otters + Otter Dock Chime (Optional)
  critters: [
    { id: "otter_1", kind: "otter", missionId: 0, x: 1840, y: 1360, homeX: 1840, homeY: 1360, cloverX: 1900, cloverY: 1340, label: "Playful River Otter" },
  ],

  chimeBells: [
    { id: "l3_otter_chime", missionId: 0, x: 1760, y: 1380, toneIndex: 3, optionalChallengeId: "opt_l3_otter_race", label: "Otter Dock Chime" },
  ],

  buildings: [
    { id: "b3_ferry_office", name: "Ferry Dock Office", archStyle: "chhaumri", doorSide: "south", x: 170, y: 380, w: 280, h: 200, roofColor: "#C89F72", roofTrim: "#8B5E34", floorTexture: "tile_interior_floor" },
    { id: "b3_bano_orchard", name: "Bano's Mango Stand", archStyle: "chhaumri", doorSide: "north", windowLit: true, x: 1920, y: 1260, w: 320, h: 200, roofColor: "#C56B4B", roofTrim: "#E8B45B", floorTexture: "tile_interior_floor" },
  ],

  walls: [
    { x: 0, y: 0, w: 2560, h: 36, color: "#3E7180" },
    { x: 0, y: 1724, w: 2560, h: 36, color: "#3E7180" },
    { x: 0, y: 36, w: 36, h: 1688, color: "#3E7180" },
    { x: 2524, y: 36, w: 36, h: 1688, color: "#3E7180" },
  ],

  secretWalls: [],
  doors: [],

  missionItems: [
    {
      id: "m8_dye_sample",
      missionId: 8,
      x: 1175,
      y: 1030,
      texture: "clue_scroll",
      label: "Purple Water Sample",
    },
  ],

  ducklings: [
    { id: "l3_duck_1", missionId: 8, x: 585, y: 790, nestX: 935, nestY: 790, label: "Canal Duckling #1" },
    { id: "l3_duck_2", missionId: 8, x: 745, y: 1005, nestX: 935, nestY: 790, label: "Canal Duckling #2" },
    { id: "l3_duck_3", missionId: 8, x: 1470, y: 740, nestX: 935, nestY: 790, label: "Canal Duckling #3" },
  ],

  taskNodes: [
    // M7: Seal 2 Broken Canal Banks + Tie Ferry Rope on Lotus Island
    {
      id: "l3_canal_repair_1",
      missionId: 7,
      order: 1,
      x: 495,
      y: 515,
      texture: "canal_break",
      doneTexture: "canal_repaired",
      sound: "water",
      verb: "Seal Bank",
      label: "West Broken Canal Bank",
      doneToast: "West Canal Bank sealed! Cross to Lotus Island to fix the east bank and Ferry Rope!",
    },
    {
      id: "l3_canal_repair_2",
      missionId: 7,
      order: 1,
      x: 875,
      y: 565,
      texture: "canal_break",
      doneTexture: "canal_repaired",
      sound: "water",
      verb: "Seal Bank",
      label: "Island Broken Canal Bank",
      doneToast: "Lotus Island Canal Bank sealed!",
    },
    {
      id: "l3_stranded_ferry",
      missionId: 7,
      priorityFirst: true,
      order: 1,
      x: 1040,
      y: 470,
      texture: "beacon_post",
      doneTexture: "beacon_post_lit",
      sound: "water",
      verb: "Tie Rope",
      label: "Ferry Rope",
      doneToast: "Ferry Rope tied! Pull both Bridge Winches [E] and seal both Broken Canal Banks!",
    },
    // M8: Save Ducklings + Clean the Canal (West Water Gate, 3 Night-Lotus buds, Purple Water Sample, Dirty Pipe Valve, Clean Water Gate)
    {
      id: "l3_canal_gate_w",
      missionId: 8,
      priorityFirst: true,
      order: 1,
      x: 495,
      y: 830,
      texture: "canal_gate_wheel",
      doneTexture: "canal_gate_wheel_open",
      sound: "water",
      verb: "Turn West Gate",
      label: "West Canal Water Gate",
      doneToast: "West Canal water calmed! Save the ducklings and shine Lamp [F] on the 3 Night-Lotus buds!",
    },
    {
      id: "l3_dye_cutoff",
      missionId: 8,
      order: 2,
      x: 1100,
      y: 695,
      texture: "steam_valve",
      sound: "water",
      requiresLotuses: 3,
      requiresItem: "m8_dye_sample",
      missingItemMsg: "Pick up the Purple Water Sample on the south island edge first!",
      verb: "Shut Pipe",
      label: "Dirty Pipe Valve",
      doneToast: "Dirty pipe shut off! Now open the Clean Water Gate [E] on the east bank!",
    },
    {
      id: "l3_canal_gate_e",
      missionId: 8,
      order: 3,
      requiresOrder: 3,
      missingOrderMsg: "Shut off the Dirty Pipe Valve on Lotus Island first!",
      x: 1320,
      y: 845,
      texture: "canal_gate_wheel",
      doneTexture: "canal_gate_wheel_open",
      sound: "water",
      verb: "Open Clean Gate",
      label: "Clean Water Gate",
      doneToast: "Fresh water flows into the canal — make sure all 3 Ducklings are safe in the Nest!",
    },
    // M9: Orchard Watering Run (East Canal Water Gate -> 3 Mango Watering Channels -> Guide 2 Boars -> All-Clear)
    {
      id: "l3_canal_gate_m9",
      missionId: 9,
      priorityFirst: true,
      order: 1,
      x: 1320,
      y: 520,
      texture: "canal_gate_wheel",
      doneTexture: "canal_gate_wheel_open",
      sound: "water",
      verb: "Open East Gate",
      label: "East Canal Water Gate",
      doneToast: "East Canal opened! Fill all 3 Mango Watering Channels [E] and guide both boars onto clover [Q]!",
    },
    {
      id: "l3_irrig_1",
      missionId: 9,
      order: 2,
      requiresTaskId: "l3_canal_gate_m9",
      missingTaskMsg: "Open the East Canal Water Gate [E] on Lotus Island first so water can reach the orchard!",
      x: 1760,
      y: 620,
      texture: "irrigation_trench_dry",
      doneTexture: "irrigation_trench_wet",
      sound: "water",
      verb: "Water Trees",
      label: "North Mango Watering Channel",
      doneToast: "North Mango Grove watered with fresh canal water!",
    },
    {
      id: "l3_irrig_2",
      missionId: 9,
      order: 2,
      requiresTaskId: "l3_canal_gate_m9",
      missingTaskMsg: "Open the East Canal Water Gate [E] on Lotus Island first!",
      x: 1810,
      y: 860,
      texture: "irrigation_trench_dry",
      doneTexture: "irrigation_trench_wet",
      sound: "water",
      verb: "Water Trees",
      label: "Center Mango Watering Channel",
      doneToast: "Center Mango Grove watered!",
    },
    {
      id: "l3_irrig_3",
      missionId: 9,
      order: 2,
      requiresTaskId: "l3_canal_gate_m9",
      missingTaskMsg: "Open the East Canal Water Gate [E] on Lotus Island first!",
      x: 1830,
      y: 1085,
      texture: "irrigation_trench_dry",
      doneTexture: "irrigation_trench_wet",
      sound: "water",
      verb: "Water Trees",
      label: "South Mango Watering Channel",
      doneToast: "All 3 Mango Watering Channels are full of fresh water!",
    },
    {
      id: "l3_orchard_clear",
      missionId: 9,
      order: 3,
      requiresOrder: 3,
      missingOrderMsg: "Open the East Canal Water Gate and fill all 3 Mango Watering Channels first!",
      x: 2150,
      y: 1105,
      texture: "beacon_post",
      doneTexture: "beacon_post_lit",
      sound: "chime",
      verb: "Ring Clear",
      label: "Orchard All-Clear Post",
      doneToast: "Orchard watered and both wild boars safe in clover — Sunset Pier opens!",
    },
  ],

  missionRules: {
    7: { levers: 2, taskNodes: 3, rewardLanternId: "lantern_07", dialogueKey: "sluices_balanced" },
    8: { lotuses: 3, ducklingsSafe: 3, taskNodes: 3, rewardLanternId: "lantern_08", dialogueKey: "lotus_bloomed" },
    9: { boarsDistracted: 2, taskNodes: 5, rewardLanternId: "lantern_09", dialogueKey: "mangoes_halted" },
  },

  deliveryTargets: [],

  npcs: [
    { id: "npc_farhan_l3", name: "Boatman Farhan · فرحان", x: 1080, y: 330, texture: "npc_farhan", dialogueText: "Ride the Giant Lily Pads across the canal, seal both Broken Canal Banks [E], tie the Ferry Rope [E], and pull both Bridge Winches [E] to lock the North Bridge!" },
    { id: "npc_bano_l3", name: "Auntie Bano · بانو", x: 2040, y: 1190, texture: "npc_amina", dialogueText: "Open the East Canal Water Gate on Lotus Island, fill all 3 Mango Watering Channels [E], and toss pebbles [Q] onto east clover to guide both wild boars!" },
  ],

  clues: [
    { id: "m3_dock_manifest", missionId: 7, x: 430, y: 460, texture: "clue_scroll" },
    { id: "m3_barge_mark", missionId: 7, x: 960, y: 420, requiresFanoos: true, texture: "clue_footprint" },
    { id: "m3b_lotus_journal", missionId: 8, x: 400, y: 920, texture: "clue_scroll" },
    { id: "m3b_island_sign", missionId: 8, x: 1080, y: 840, texture: "clue_scroll" },
    { id: "m3c_mango_grove", missionId: 9, x: 1770, y: 630, texture: "clue_scroll" },
    { id: "m3c_otter_dock", missionId: 9, x: 1860, y: 1300, texture: "clue_footprint" },
  ],

  lanterns: [
    { id: "lantern_07", missionId: 7, x: 1080, y: 410, rewardLocked: true },
    { id: "lantern_08", missionId: 8, x: 1120, y: 970, rewardLocked: true },
    { id: "lantern_09", missionId: 9, x: 2100, y: 1210, rewardLocked: true },
  ],

  fragments: [
    { id: "frag_l3_1", x: 1080, y: 1460 },
    { id: "frag_l3_2", x: 2340, y: 300 },
    { id: "frag_l3_3", x: 240, y: 1460 },
  ],

  coins: [
    { id: "c_l3_1", x: 320, y: 320 }, { id: "c_l3_2", x: 460, y: 450 }, { id: "c_l3_3", x: 1020, y: 520 },
    { id: "c_l3_4", x: 1120, y: 740 }, { id: "c_l3_5", x: 1080, y: 1150 }, { id: "c_l3_6", x: 1820, y: 540 },
    { id: "c_l3_7", x: 2080, y: 540 }, { id: "c_l3_8", x: 2060, y: 840 }, { id: "c_l3_9", x: 2240, y: 1060 },
    { id: "c_l3_10", x: 1860, y: 1480 }, { id: "c_l3_11", x: 960, y: 1460 },
    { id: "c_l3_swim1", x: 680, y: 1160 }, { id: "c_l3_swim2", x: 1510, y: 1180 },
  ],

  worldEffects: [
    { id: "we_l3_m7_a", missionId: 7, kind: "lamp", x: 460, y: 330, label: "West Ferry Pier Lamp" },
    { id: "we_l3_m7_b", missionId: 7, kind: "lamp", x: 980, y: 350, label: "Island Ferry Lamp" },
    { id: "we_l3_m8_a", missionId: 8, kind: "garden", x: 980, y: 920, label: "Lotus Island Flowers West" },
    { id: "we_l3_m8_b", missionId: 8, kind: "garden", x: 1220, y: 920, label: "Lotus Island Flowers East" },
    { id: "we_l3_m9_a", missionId: 9, kind: "bunting", x: 1980, y: 1180, label: "Orchard Harvest Bunting" },
    { id: "we_l3_m9_b", missionId: 9, kind: "lamp", x: 2240, y: 1410, label: "Sunset Pier Lamp" },
  ],

  chests: [
    { id: "chest_l3_island", x: 1240, y: 1380, coins: 40, label: "Lotus Island Chest" },
    { id: "chest_l3_orchard", x: 2340, y: 460, coins: 35, label: "Orchard Harvest Chest" },
    { id: "chest_l3_river_cove", x: 680, y: 1220, coins: 40, label: "Swim Cove Treasure" },
  ],

  checkpoints: [
    { id: "l3_cp_west", x: 340, y: 340, label: "West Canal Bank" },
    { id: "l3_cp_island", x: 1080, y: 640, label: "Lotus Island" },
    { id: "l3_cp_orchard", x: 1820, y: 520, label: "Mango Orchard" },
  ],

  regionPortals: [
    {
      id: "gate_l3_to_l2",
      x: 160,
      y: 160,
      targetLevelId: 2,
      targetSpawn: { x: 2150, y: 1520 },
      unlockMissionRequired: 0,
      label: "North Steps -> Whispering Kite Hills",
    },
    {
      id: "gate_l3_to_l4",
      x: 2380,
      y: 1440,
      targetLevelId: 4,
      targetSpawn: { x: 210, y: 420 },
      unlockMissionRequired: 9,
      label: "Sunset Pier -> Sunset Tidepools",
    },
  ],

  signboards: [
    { x: 450, y: 870, text: "کنول کھلائیں · Press [E] or Lamp [F] near Lotus Buds" },
    { x: 1820, y: 460, text: "آم کا باغ · Giant Mango Orchard" },
  ],

  stairs: [
    { x: 492, y: 320, label: "North Bridge" },
    { x: 878, y: 320, label: "Water Garden" },
    { x: 2040, y: 1152, label: "Orchard Courtyard" },
  ],

  decorProps: [
    { x: 155, y: 660, texture: "flower_patch" },
    { x: 340, y: 1090, texture: "flower_patch" },
    { x: 155, y: 1320, texture: "flower_patch" },
    { x: 1060, y: 600, texture: "flower_patch" },
    { x: 1020, y: 1340, texture: "flower_patch" },
    { x: 1200, y: 1300, texture: "flower_patch" },
    { x: 1750, y: 980, texture: "flower_patch" },
    { x: 1740, y: 360, texture: "flower_patch" },
    { x: 2320, y: 1260, texture: "flower_patch" },
    { x: 2070, y: 1240, texture: "village_bazaar_rug" },
    { x: 290, y: 600, texture: "village_bazaar_rug" },
  ],

  scenery: [
    { x: 200, y: 920, texture: "gulzar_neem_tree" }, { x: 200, y: 1220, texture: "gulzar_neem_tree" },
    { x: 120, y: 480, texture: "gulzar_neem_tree" }, { x: 130, y: 1580, texture: "olive_tree" },
    { x: 960, y: 160, texture: "gulzar_neem_tree" }, { x: 1240, y: 160, texture: "olive_tree" },
    { x: 940, y: 1560, texture: "gulzar_neem_tree" }, { x: 1240, y: 1580, texture: "olive_tree" },
    { x: 1860, y: 320, texture: "orchard_mango_tree" },
    { x: 2060, y: 310, texture: "orchard_mango_tree" }, { x: 2240, y: 320, texture: "orchard_mango_tree" },
    { x: 2360, y: 720, texture: "orchard_mango_tree" }, { x: 1920, y: 540, texture: "orchard_mango_tree" },
    { x: 2260, y: 520, texture: "orchard_mango_tree" }, { x: 2120, y: 820, texture: "orchard_mango_tree" },
    { x: 2350, y: 1040, texture: "orchard_mango_tree" }, { x: 2430, y: 360, texture: "orchard_mango_tree" },
    { x: 1890, y: 1240, texture: "orchard_basket" }, { x: 2255, y: 1290, texture: "orchard_basket" },
    { x: 1950, y: 455, texture: "orchard_basket" }, { x: 2320, y: 600, texture: "orchard_basket" },
    { x: 430, y: 360, texture: "village_lamp" }, { x: 960, y: 390, texture: "village_lamp" },
    { x: 420, y: 760, texture: "village_lamp" }, { x: 1280, y: 420, texture: "village_lamp" },
    { x: 1760, y: 1210, texture: "village_lamp" }, { x: 2260, y: 1380, texture: "village_lamp" },
    { x: 1820, y: 1200, texture: "village_bench" }, { x: 230, y: 640, texture: "village_bench" },
    { x: 1120, y: 1260, texture: "village_bench" }, { x: 2360, y: 1580, texture: "village_bench" },
    { x: 350, y: 1410, texture: "gulzar_planter" }, { x: 1920, y: 1175, texture: "gulzar_planter" },
    { x: 2210, y: 1175, texture: "gulzar_planter" },
  ],
};
