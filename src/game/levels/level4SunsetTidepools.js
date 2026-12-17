// Level 4: Sunset Tidepools ("غروب ساحل") — Warm Sunset
// 3 Main Missions:
//   Mission 10: Read the Tide (Check Water Depth Post, cross dry Middle Sand Path at Low Tide, check Sea Safety Marker & turn on Storm Warning Light)
//   Mission 11: Turtle Rescue Route (Peaceful rescue: turn off 3 bright beach lights, keep Lamp [F] OFF near nests & guide 3 baby sea turtles to dark waves)
//   Mission 12: Race Against the Tide (Cross East Sea Path at Low Tide or swing from Boardwalk [Q] into Cove Storehouse, open Hidden Wall [F], grab Stolen Boat List & ring Harbor Warning Bell)
// 2 Optional Side Challenges (Low-Tide Reef Pearl, Beach Sun Stone)

export const LEVEL_4_SUNSET_TIDEPOOLS = {
  levelId: 4,
  name: "Sunset Tidepools",
  urduLabel: "غروب ساحل",
  theme: "sunset_tidepools",
  timeOfDay: "sunset",
  timeLabel: "Warm Sunset",
  defaultAmbience: "coast",
  defaultZoneName: "Sunset Beach Boardwalk",
  worldWidth: 2560,
  worldHeight: 1760,
  spawn: { x: 210, y: 420 },
  missionSpawns: {
    10: { x: 460, y: 1120 },
    11: { x: 1120, y: 720 },
    12: { x: 1180, y: 1200 },
  },
  ambientDarkness: { active: false, alpha: 0 },

  terrainZones: [
    { x: 0, y: 0, w: 2560, h: 1760, texture: "tile_coastal_sand", label: "Golden Sunset Dunes", subtitle: "Warm sandy shore and sea breeze" },
    // Southern ocean shoreline + tidal pools
    { x: 36, y: 1280, w: 2488, h: 444, texture: "tile_river_water", label: "Tidepool Ocean Surf", subtitle: "Shallow waves and glowing sea pools" },
    // Raised sand paths inside tidal cove (passable at low tide!)
    { x: 260, y: 1240, w: 460, h: 320, texture: "tile_coastal_sand", label: "Coral Cove Beach", subtitle: "Tidepools and warm sunset surf" },
    { x: 630, y: 1255, w: 100, h: 95, texture: "tile_coastal_sand" },
    { x: 700, y: 1340, w: 200, h: 120, texture: "tile_coastal_sand", label: "Dry Middle Sand Path", subtitle: "Safe sandbar between tidal waves" },
    { x: 860, y: 1320, w: 340, h: 280, texture: "tile_coastal_sand", label: "Outer Reef Sandbar", subtitle: "Reef rocks and storm warning light" },
    { x: 1220, y: 1240, w: 440, h: 260, texture: "tile_coastal_sand", label: "East Sea Path", subtitle: "Low-tide crossing to Harbor Yard" },
    // Seaside Boardwalk & Turtle Nest Beach Terrace
    { x: 160, y: 340, w: 2180, h: 180, texture: "tile_wood_pier", label: "Sunset Boardwalk", subtitle: "Timber pier overlooking the sea" },
    { x: 840, y: 540, w: 680, h: 580, texture: "tile_upper_terrace", label: "Turtle Watch Terrace", subtitle: "Quiet beach nests for baby sea turtles" },
    // East Smuggler Cove & Mountain Lift
    { x: 1580, y: 520, w: 780, h: 660, texture: "tile_oldtown_cobble", label: "Cove Harbor Yard", subtitle: "Coastal storehouse and warning bell" },
  ],

  waterZones: [
    {
      x: 36,
      y: 1280,
      w: 2488,
      h: 444,
      safeSandCutouts: [
        { x: 260, y: 1240, w: 460, h: 320 },
        { x: 630, y: 1255, w: 100, h: 95 },
        { x: 700, y: 1340, w: 200, h: 120 },
        { x: 860, y: 1320, w: 340, h: 280 },
        { x: 1220, y: 1240, w: 440, h: 260 },
      ],
    },
  ],

  // M10 & M12: Animated Coastal Sea Waves (wait on dry sand cutouts between waves!)
  tideZones: [
    {
      id: "l4_tide_cove",
      x: 260,
      y: 1290,
      w: 365,
      h: 260,
      cycleSec: 9.5,
      dealsDamage: true,
      damageMsg: "Washed back by a big wave! Wait on dry sand for Low Tide.",
      label: "Coral Cove Wave",
    },
    {
      id: "l4_tide_reef",
      x: 845,
      y: 1320,
      w: 355,
      h: 260,
      cycleSec: 9.5,
      dealsDamage: true,
      damageMsg: "Hit by a sea wave! Cross at Low Tide toward the Storm Warning Light.",
      label: "Outer Reef Wave",
    },
    {
      id: "l4_tide_east_causeway",
      x: 1230,
      y: 1280,
      w: 320,
      h: 200,
      cycleSec: 8.8,
      dealsDamage: true,
      damageMsg: "Caught by the rising sea path! Sprint during Low Tide or take the High Boardwalk!",
      label: "East Sea Path",
    },
  ],

  // All currentZones strictly inside visible wet ocean/tidepool channel water
  currentZones: [
    { id: "l4_shore_rip", missionId: 10, x: 270, y: 1330, w: 340, h: 150, vx: -58, vy: 20, label: "Shore Wave Pull" },
    { id: "l4_reef_rip", missionId: 10, difficultyMin: "medium", x: 845, y: 1320, w: 320, h: 170, vx: -64, vy: 26, label: "Reef Wave Pull" },
  ],

  // M11: Peaceful Turtle Rescue — turn off bright beach lights & keep Lamp OFF!
  floodlights: [
    { id: "l4_fl_1", missionId: 11, x: 910, y: 860, radius: 145, taskId: "l4_cut_light_1" },
    { id: "l4_fl_2", missionId: 11, x: 1180, y: 740, radius: 145, taskId: "l4_cut_light_2" },
    { id: "l4_fl_3", missionId: 11, x: 1445, y: 905, radius: 145, taskId: "l4_cut_light_3" },
  ],

  hatchlings: [
    { id: "l4_turtle_1", missionId: 11, x: 965, y: 1055, targetX: 965, targetY: 1225 },
    { id: "l4_turtle_2", missionId: 11, x: 1180, y: 1080, targetX: 1180, targetY: 1225 },
    { id: "l4_turtle_3", missionId: 11, x: 1385, y: 1055, targetX: 1385, targetY: 1225 },
  ],

  sunMirrors: [],
  critters: [],
  telegraphStrikes: [],

  // M12: Smuggler Cove Patrols, Cover Bushes & Optional High-Cliff Rope Swing Bypass
  coverSpots: [
    { id: "l4_bush_1", x: 1650, y: 720, radius: 42 },
    { id: "l4_bush_2", x: 1775, y: 905, radius: 42 },
    { id: "l4_bush_3", x: 1925, y: 695, radius: 40 },
    { id: "l4_bush_4", x: 1940, y: 905, radius: 40 },
  ],

  guards: [
    {
      id: "l4_coast_guard",
      role: "helpful",
      missionId: 10,
      name: "Coast Guard Sami",
      x: 560,
      y: 1160,
      mood: "warm",
      dialogueText: "Check the Water Depth Post [E] first, then watch the white sea foam—cross Coral Cove at Low Tide, pause on the dry Middle Sand Path, and turn on the Storm Warning Light!",
    },
    {
      id: "l4_smuggler_1",
      role: "hostile",
      missionId: 12,
      speed: 86,
      chaseSpeed: 138,
      visionRange: 195,
      fovDeg: 66,
      catchMsg: "Spotted by a cove guard! Hide in bushes [Shift] or take the Boardwalk Rope Swing [Q].",
      waypoints: [
        { x: 1710, y: 660 },
        { x: 1790, y: 915 },
      ],
    },
    {
      id: "l4_smuggler_2",
      role: "social",
      missionId: 12,
      name: "Night Dock Hand Imran",
      x: 1935,
      y: 775,
      mood: "worried",
      requiresClueId: "m4c_crab_rhythm",
      resolveByTalk: true,
      moveAfterResolveX: 1935,
      moveAfterResolveY: 915,
      blockedText: "Stop! The boss said nobody goes near that back wall tonight!",
      resolvedText: "Wait—you found notes about stolen boats on the beach? Go ahead and open the hidden wall [F], I don't want trouble!",
    },
    {
      id: "l4_smuggler_int",
      role: "hostile",
      missionId: 12,
      difficultyMin: "medium",
      speed: 82,
      chaseSpeed: 135,
      visionRange: 175,
      fovDeg: 62,
      catchMsg: "Caught inside the storehouse! Use bushes [Shift] or toss a pebble [Q].",
      waypoints: [
        { x: 1940, y: 675 },
        { x: 1940, y: 925 },
      ],
    },
  ],

  grappleRings: [
    {
      id: "l4_cove_rope",
      missionId: 12,
      x: 1945,
      y: 495,
      targetX: 1945,
      targetY: 675,
      bidirectional: true,
      skipIfPastX: 1855,
      label: "Boardwalk Rope Swing into West Cove Yard [Q]",
    },
  ],

  buildings: [
    { id: "b4_dye_pavilion", name: "Smuggler Cove Storehouse", archStyle: "haveli_courtyard", windowLit: true, x: 1840, y: 620, w: 460, h: 380, roofColor: "#3E7180", roofTrim: "#E8B45B", floorTexture: "tile_interior_floor" },
  ],

  walls: [
    { x: 0, y: 0, w: 2560, h: 36, color: "#3E7180" },
    { x: 0, y: 1724, w: 2560, h: 36, color: "#3E7180" },
    { x: 0, y: 36, w: 36, h: 1688, color: "#3E7180" },
    { x: 2524, y: 36, w: 36, h: 1688, color: "#3E7180" },

    // Cove Storehouse Walls (west doorway y: 740..840, north rope-drop ledge gap x: 1895..1995 west of secret wall)
    { x: 1840, y: 620, w: 55, h: 20, color: "#2D5260" },
    { x: 1995, y: 620, w: 305, h: 20, color: "#2D5260" },
    { x: 1840, y: 980, w: 460, h: 20, color: "#2D5260" },
    { x: 2280, y: 620, w: 20, h: 380, color: "#2D5260" },
    { x: 1840, y: 620, w: 20, h: 120, color: "#2D5260" },
    { x: 1840, y: 840, w: 20, h: 160, color: "#2D5260" },
  ],

  secretWalls: [
    { id: "l4_indigo_mural", x: 2040, y: 810, w: 20, h: 340, color: "#3E7180", label: "Hidden Cove Brick Wall", missionId: 12 },
  ],

  doors: [],

  taskNodes: [
    // M10: Read the Tide (Check Water Depth Post -> Check Sea Safety Marker -> Turn On Storm Warning Light)
    {
      id: "l4_tide_gauge",
      missionId: 10,
      order: 1,
      priorityFirst: true,
      x: 460,
      y: 1210,
      texture: "beacon_post",
      doneTexture: "beacon_post_lit",
      sound: "clue",
      verb: "Check Depth",
      label: "Water Depth Post",
      doneToast: "Water Depth Post checked! Cross at Low Tide to Middle Sand Path and check the Sea Safety Marker!",
    },
    {
      id: "l4_reef_buoy",
      missionId: 10,
      order: 2,
      requiresOrder: 2,
      missingOrderMsg: "Check the Water Depth Post on Coral Beach first!",
      x: 785,
      y: 1390,
      texture: "beacon_post",
      doneTexture: "beacon_post_lit",
      sound: "water",
      verb: "Check Marker",
      label: "Sea Safety Marker",
      doneToast: "Sea Safety Marker checked! Wait on dry sand, then turn on the Storm Warning Light!",
    },
    {
      id: "l4_reef_seagate",
      missionId: 10,
      order: 3,
      requiresOrder: 3,
      missingOrderMsg: "Check the Sea Safety Marker on Middle Sand Path first!",
      x: 1040,
      y: 1440,
      texture: "beacon_post",
      doneTexture: "beacon_post_lit",
      sound: "beacon",
      verb: "Turn On Light",
      label: "Storm Warning Light",
      doneToast: "Storm Warning Light is on — fishing boats stay safe before big waves!",
    },
    // M11: Turn off 3 Bright Beach Lights confusing baby sea turtles
    {
      id: "l4_cut_light_1",
      missionId: 11,
      x: 910,
      y: 860,
      texture: "breaker_box",
      doneTexture: "beacon_post_lit",
      sound: "switch",
      verb: "Turn Off Light",
      label: "Bright Pier Light",
      doneToast: "Bright Pier Light turned off — keep your Lamp [F] OFF near the baby turtles!",
    },
    {
      id: "l4_cut_light_2",
      missionId: 11,
      x: 1180,
      y: 740,
      texture: "breaker_box",
      doneTexture: "beacon_post_lit",
      sound: "switch",
      verb: "Turn Off Light",
      label: "Bright Boardwalk Light",
      doneToast: "Bright Boardwalk Light turned off!",
    },
    {
      id: "l4_cut_light_3",
      missionId: 11,
      x: 1445,
      y: 905,
      texture: "breaker_box",
      doneTexture: "beacon_post_lit",
      sound: "switch",
      verb: "Turn Off Light",
      label: "Bright Dune Light",
      doneToast: "All bright beach lights are off — watch the baby sea turtles reach the dark waves!",
    },
    // M12: Race Against the Tide (Cross East Sea Path at Low Tide -> Open Hidden Wall -> Ring Harbor Warning Bell)
    {
      id: "l4_tide_race_post",
      missionId: 12,
      order: 1,
      priorityFirst: true,
      x: 1585,
      y: 1265,
      texture: "beacon_post",
      doneTexture: "beacon_post_lit",
      sound: "water",
      verb: "Signal Cove Gate",
      label: "East Sea Path Post",
      doneToast: "Made it across the tide! Now enter Cove Storehouse (West Door or Boardwalk Rope [Q])!",
    },
    {
      id: "l4_breeze_shutter",
      missionId: 12,
      order: 2,
      x: 2215,
      y: 740,
      texture: "sluice_gate",
      doneTexture: "sluice_gate_open",
      requiresItem: "m12_smuggler_manifest",
      missingItemMsg: "Pick up the Stolen Boat List inside the hidden storehouse room first!",
      sound: "beacon",
      verb: "Ring Warning",
      label: "Harbor Warning Bell",
      doneToast: "Warning bell rang — Coast Helpers stop the boat and the Mountain Lift opens!",
    },
  ],

  missionRules: {
    10: { taskNodes: 3, rewardLanternId: "lantern_10", dialogueKey: "tide_channels_open" },
    11: { taskNodes: 3, hatchlingsSafe: 3, rewardLanternId: "lantern_11", dialogueKey: "mirrors_aligned" },
    12: { secretWalls: 1, taskNodes: 2, rewardLanternId: "lantern_12" },
  },

  missionItems: [
    { id: "m12_smuggler_manifest", missionId: 12, texture: "clue_scroll", x: 2150, y: 865, label: "Stolen Boat List" },
    { id: "l4_reef_pearl", missionId: 0, kind: "optional", texture: "starfish_collectible", x: 1030, y: 1460, optionalChallengeId: "opt_l4_tide_pearl", label: "Outer Reef Pearl" },
  ],

  sundialSecrets: [
    { id: "l4_sundial_stone", x: 740, y: 880, optionalChallengeId: "opt_l4_sundial", label: "Beach Sun Stone (Use Lamp [F])" },
  ],

  deliveryTargets: [],

  npcs: [
    { id: "npc_rashid_l4", name: "Coast Helper Rashid · راشد", x: 1640, y: 865, texture: "npc_merchant", dialogueText: "Cross the East Sea Path at Low Tide [E], sneak into Cove Storehouse—or swing from Sunset Boardwalk [Q]—open the Hidden Brick Wall [F], and grab the Stolen Boat List!" },
    { id: "npc_tide_l4", name: "Tide Watcher", x: 420, y: 1070, texture: "npc_citizen", dialogueText: "Watch the white sea waves! Check the Water Depth Post [E], cross at Low Tide, pause on dry sand, and turn on the Storm Warning Light [E]!" },
  ],

  clues: [
    { id: "m4_dye_chalk", missionId: 10, x: 380, y: 1030, texture: "clue_scroll" },
    { id: "m4a_tide_chart", missionId: 10, x: 640, y: 1140, texture: "clue_footprint" },
    { id: "m4_guard_orders", missionId: 11, x: 1040, y: 740, texture: "clue_scroll" },
    { id: "m4b_mirror_sketch", missionId: 11, x: 1310, y: 740, texture: "clue_scroll" },
    { id: "m4c_crab_rhythm", missionId: 12, x: 1580, y: 760, texture: "clue_footprint" },
    { id: "m4c_indigo_cloth", missionId: 12, x: 1960, y: 740, requiresFanoos: true, texture: "clue_scroll" },
  ],

  lanterns: [
    { id: "lantern_10", missionId: 10, x: 460, y: 1160, rewardLocked: true },
    { id: "lantern_11", missionId: 11, x: 1180, y: 890, rewardLocked: true },
    { id: "lantern_12", missionId: 12, x: 1680, y: 940, rewardLocked: true },
  ],

  fragments: [
    { id: "frag_l4_1", x: 1030, y: 1380 },
    { id: "frag_l4_2", x: 2210, y: 880 },
    { id: "frag_l4_3", x: 740, y: 940 },
  ],

  coins: [
    { id: "c_l4_1", x: 340, y: 420 }, { id: "c_l4_2", x: 620, y: 420 }, { id: "c_l4_3", x: 960, y: 420 },
    { id: "c_l4_4", x: 1340, y: 420 }, { id: "c_l4_5", x: 1180, y: 700 }, { id: "c_l4_6", x: 420, y: 1320 },
    { id: "c_l4_7", x: 560, y: 1380 }, { id: "c_l4_8", x: 940, y: 1420 }, { id: "c_l4_9", x: 1960, y: 880 },
    { id: "c_l4_10", x: 2180, y: 690 }, { id: "c_l4_11", x: 2260, y: 420 },
    { id: "c_l4_swim1", x: 760, y: 1580 }, { id: "c_l4_swim2", x: 1290, y: 1460 },
  ],

  worldEffects: [
    { id: "we_l4_m10_a", missionId: 10, kind: "lamp", x: 360, y: 1140, label: "Coral Cove Lamp West" },
    { id: "we_l4_m10_b", missionId: 10, kind: "lamp", x: 560, y: 1140, label: "Coral Cove Lamp East" },
    { id: "we_l4_m11_a", missionId: 11, kind: "bunting", x: 1180, y: 580, label: "Turtle Nest Banner" },
    { id: "we_l4_m11_b", missionId: 11, kind: "garden", x: 1040, y: 1140, label: "Protected Nest Grass" },
    { id: "we_l4_m12_a", missionId: 12, kind: "lamp", x: 1760, y: 820, label: "Cove Watch Lamp" },
    { id: "we_l4_m12_b", missionId: 12, kind: "bunting", x: 1980, y: 580, label: "Harbor Festival Bunting" },
  ],

  chests: [
    { id: "chest_l4_reef", x: 1110, y: 1460, coins: 45, label: "Outer Reef Treasure" },
    { id: "chest_l4_dye", x: 2210, y: 690, coins: 40, label: "Smuggler Cache Chest" },
  ],

  checkpoints: [
    { id: "l4_cp_boardwalk", x: 320, y: 420, label: "Sunset Boardwalk" },
    { id: "l4_cp_mirrors", x: 1180, y: 780, label: "Turtle Watch Terrace" },
  ],

  regionPortals: [
    {
      id: "gate_l4_to_l3",
      x: 110,
      y: 420,
      targetLevelId: 3,
      targetSpawn: { x: 2250, y: 1440 },
      unlockMissionRequired: 0,
      label: "West Pier -> Lotus Canal",
    },
    {
      id: "gate_l4_to_l5",
      x: 2420,
      y: 420,
      targetLevelId: 5,
      targetSpawn: { x: 220, y: 1480 },
      unlockMissionRequired: 12,
      label: "Mountain Cableway -> Crystal Frost Ridge",
    },
  ],

  signboards: [
    { x: 460, y: 1185, text: "سمندری جوار بھاٹا · Read the Tide & Wait for Low Tide!" },
    { x: 2310, y: 390, text: "برفیلی چوٹی -> Crystal Frost Ridge" },
  ],

  scenery: [
    { x: 1180, y: 660, texture: "garden_fountain" }, { x: 640, y: 640, texture: "tidepool_rock" },
    { x: 1460, y: 800, texture: "village_bench" }, { x: 1620, y: 400, texture: "village_lamp" },
    { x: 420, y: 335, texture: "village_lamp" }, { x: 1020, y: 335, texture: "village_lamp" },
    { x: 300, y: 1120, texture: "tidepool_rock" }, { x: 1600, y: 1120, texture: "tidepool_rock" },
    { x: 760, y: 640, texture: "flower_patch" },
    { x: 240, y: 600, texture: "coastal_palm" }, { x: 520, y: 620, texture: "coastal_palm" },
    { x: 810, y: 1110, texture: "coastal_palm" }, { x: 1540, y: 620, texture: "coastal_palm" },
    { x: 2380, y: 640, texture: "coastal_palm" },
    { x: 380, y: 920, texture: "driftwood_log" }, { x: 1490, y: 1140, texture: "driftwood_log" },
  ],
};
