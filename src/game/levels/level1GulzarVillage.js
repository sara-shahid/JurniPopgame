// Level 1: Gulzar Village ("گلزار گاؤں") — Morning Breeze
// 3 Main Missions:
//   Mission 1: Busy Village Market (Dodge rickshaws & carts, push Tea & Sugar Box, deliver Bread Basket & Herbal Tea Basket, ring Market Bell)
//   Mission 2: Paint the Village Arch (Find 2 Paint Patterns, sneak past Grove mischief & turn the 4 painted tiles upright)
//   Mission 3: Clinic Medicine Run (Ride Teal Village Bike through morning traffic or quiet alleys to deliver the Clinic Medicine Box)
// 2 Optional Side Challenges (Courtyard Pigeons, Ivy Wall Lamp Secret) + East Path -> Level 2

export const LEVEL_1_GULZAR = {
  levelId: 1,
  name: "Gulzar Village",
  urduLabel: "گلزار گاؤں",
  theme: "gulzar_village",
  timeOfDay: "morning",
  timeLabel: "Morning Breeze",
  defaultAmbience: "village",
  defaultZoneName: "Village Entrance",
  defaultZoneSubtitle: "West gate, Amina's Bakery, and morning chai lane",
  worldWidth: 2560,
  worldHeight: 1760,
  spawn: { x: 220, y: 900 },
  missionSpawns: {
    1: { x: 220, y: 900 },
    2: { x: 1180, y: 860 },
    3: { x: 1360, y: 1420 },
  },
  ambientDarkness: { active: false, alpha: 0 },

  terrainZones: [
    { x: 0, y: 0, w: 2560, h: 1760, texture: "tile_forest_grass", worldBadge: false, label: "Village Entrance", subtitle: "West gate, Amina's Bakery, and morning chai lane" },
    // Northwest & East Garden Lanes (connected across the north behind Prayer Hall & Woodworker's Shop)
    { x: 36, y: 36, w: 620, h: 440, texture: "tile_garden_grass", badgeX: 110, badgeY: 66, label: "Garden Lane", subtitle: "Shady neem gardens and quiet Mud-brick paths" },
    { x: 1800, y: 36, w: 724, h: 1192, texture: "tile_garden_grass", badgeX: 1850, badgeY: 64, label: "Garden Lane", subtitle: "Olive Grove, Old Ivy Courtyard, and East Village Gate" },
    { x: 140, y: 240, w: 540, h: 110, texture: "tile_dirt_path" },
    { x: 460, y: 240, w: 120, h: 988, texture: "tile_dirt_path" },
    // Village Entrance (West Gate, Amina's Bakery Plaza & West Market Approach)
    { x: 36, y: 476, w: 564, h: 752, texture: "tile_forest_grass", badgeX: 64, badgeY: 486, label: "Village Entrance", subtitle: "West gate, Amina's Bakery, and morning chai lane" },
    { x: 80, y: 820, w: 520, h: 160, texture: "tile_oldtown_cobble" },
    { x: 200, y: 720, w: 380, h: 120, texture: "tile_oldtown_cobble" },
    // Village Courtyard (Prayer Hall Dome, Woodworker's Shop & North Alley)
    { x: 640, y: 36, w: 1160, h: 584, texture: "tile_oldtown_cobble", badgeX: 685, badgeY: 60, label: "Village Courtyard", subtitle: "Prayer Hall dome, Woodworker's Shop, and artisan alley" },
    { x: 1120, y: 180, w: 160, h: 460, texture: "tile_oldtown_cobble" },
    { x: 1820, y: 420, w: 220, h: 780, texture: "tile_dirt_path" },
    { x: 2040, y: 430, w: 400, h: 330, texture: "tile_garden_grass" },
    // Village Market (Central Bazaar Square, Market Road, Chai Stall & Bano's Shop)
    { x: 600, y: 620, w: 1220, h: 608, texture: "tile_forest_grass", worldBadge: false, label: "Village Market", subtitle: "Gulzar Square, morning market stalls, and Truck-Art Arch" },
    { x: 600, y: 820, w: 1420, h: 160, texture: "tile_oldtown_cobble" },
    { x: 920, y: 620, w: 560, h: 520, texture: "tile_oldtown_cobble", badgeX: 936, badgeY: 634, label: "Village Market", subtitle: "Gulzar Square, morning market stalls, and Truck-Art Arch" },
    { x: 1120, y: 1120, w: 160, h: 116, texture: "tile_oldtown_cobble" },
    { x: 1480, y: 500, w: 340, h: 320, texture: "tile_oldtown_cobble" },
    { x: 2000, y: 760, w: 480, h: 170, texture: "tile_oldtown_cobble" },
    // River & Southern Riverside Clinic Bank
    { x: 36, y: 1240, w: 2488, h: 160, texture: "tile_river_water" },
    { x: 36, y: 1412, w: 2488, h: 312, texture: "tile_forest_grass", worldBadge: false, label: "Riverside Clinic Bank", subtitle: "Watermill bridge, Riverside Clinic, and riverfront garden" },
    { x: 280, y: 1412, w: 1940, h: 210, texture: "tile_dirt_path", badgeX: 400, badgeY: 1424, label: "Riverside Clinic Bank", subtitle: "Watermill bridge, Riverside Clinic, and riverfront garden" },
  ],

  waterZones: [{ x: 36, y: 1240, w: 2488, h: 160 }],

  bridges: [
    { id: "l1_main_bridge", x: 1110, y: 1228, w: 180, h: 184, texture: "tile_wood_pier", activeByDefault: true },
    { id: "l1_west_bridge", x: 465, y: 1228, w: 110, h: 184, texture: "tile_wood_pier", activeByDefault: true },
  ],

  buildings: [
    { id: "b1_amina_bakery", name: "Amina's Bakery & Health Post", archStyle: "gulzar_brick", x: 160, y: 500, w: 300, h: 240, roofColor: "#C56B4B", roofTrim: "#E8B45B", floorTexture: "tile_interior_floor" },
    { id: "b1_prayer_hall", name: "Village Prayer Hall", archStyle: "prayer_dome", x: 680, y: 140, w: 400, h: 300, roofColor: "#3E7180", roofTrim: "#F4EBDD", floorTexture: "tile_interior_floor" },
    { id: "b1_carpenter_workshop", name: "Woodworker's Shop", archStyle: "workshop_gable", x: 1340, y: 160, w: 380, h: 260, roofColor: "#8C583A", roofTrim: "#DFC498", floorTexture: "tile_interior_floor" },
    { id: "b1_bano_store", name: "Bano's Market Shop", archStyle: "chhaumri", doorSide: "south", x: 1500, y: 510, w: 320, h: 230, roofColor: "#C89F72", roofTrim: "#8B5E34", floorTexture: "tile_interior_floor" },
    { id: "b1_old_ivy_house", name: "Old Ivy Courtyard", archStyle: "haveli_courtyard", windowLit: true, x: 2060, y: 450, w: 360, h: 290, roofColor: "#5E7347", roofTrim: "#E8B45B", floorTexture: "tile_interior_floor" },
    { id: "b1_tea_cottage", name: "Riverside Clinic", archStyle: "chhaumri", doorSide: "north", windowLit: true, x: 1420, y: 1430, w: 340, h: 210, roofColor: "#BA8E5F", roofTrim: "#734B26", floorTexture: "tile_interior_floor" },
  ],

  walls: [
    { x: 0, y: 0, w: 2560, h: 36, color: "#5E7347" },
    { x: 0, y: 1724, w: 2560, h: 36, color: "#5E7347" },
    { x: 0, y: 36, w: 36, h: 1688, color: "#5E7347" },
    { x: 2524, y: 36, w: 36, h: 1688, color: "#5E7347" },

    // Amina's Health & Bread Post (south door x: 260..360)
    { x: 160, y: 500, w: 300, h: 20, color: "#8C6846" },
    { x: 160, y: 500, w: 20, h: 240, color: "#8C6846" },
    { x: 440, y: 500, w: 20, h: 240, color: "#8C6846" },
    { x: 160, y: 720, w: 100, h: 20, color: "#8C6846" },
    { x: 360, y: 720, w: 100, h: 20, color: "#8C6846" },

    // Village Prayer Hall (south door x: 830..930)
    { x: 680, y: 140, w: 400, h: 20, color: "#3E7180" },
    { x: 680, y: 140, w: 20, h: 300, color: "#3E7180" },
    { x: 1060, y: 140, w: 20, h: 300, color: "#3E7180" },
    { x: 680, y: 420, w: 150, h: 20, color: "#3E7180" },
    { x: 930, y: 420, w: 150, h: 20, color: "#3E7180" },

    // Woodworker's Shop (south door x: 1480..1580)
    { x: 1340, y: 160, w: 380, h: 20, color: "#7C5838" },
    { x: 1340, y: 160, w: 20, h: 260, color: "#7C5838" },
    { x: 1700, y: 160, w: 20, h: 260, color: "#7C5838" },
    { x: 1340, y: 400, w: 140, h: 20, color: "#7C5838" },
    { x: 1580, y: 400, w: 140, h: 20, color: "#7C5838" },

    // Old Ivy Courtyard walls (south door x: 2120..2210; interior partition meeting secret wall)
    { x: 2060, y: 450, w: 360, h: 20, color: "#5E7347" },
    { x: 2060, y: 450, w: 20, h: 290, color: "#5E7347" },
    { x: 2400, y: 450, w: 20, h: 290, color: "#5E7347" },
    { x: 2060, y: 720, w: 60, h: 20, color: "#5E7347" },
    { x: 2210, y: 720, w: 210, h: 20, color: "#5E7347" },
    { x: 2230, y: 580, w: 20, h: 160, color: "#5E7347" },

    // Riverside Relief Post (north door x: 1540..1640, generous 84px rear path y: 1640..1724)
    { x: 1420, y: 1620, w: 340, h: 20, color: "#7C5838" },
    { x: 1420, y: 1430, w: 20, h: 210, color: "#7C5838" },
    { x: 1740, y: 1430, w: 20, h: 210, color: "#7C5838" },
    { x: 1420, y: 1430, w: 120, h: 20, color: "#7C5838" },
    { x: 1640, y: 1430, w: 120, h: 20, color: "#7C5838" },
  ],

  secretWalls: [
    { id: "l1_ivy_cache_wall", x: 2240, y: 525, w: 20, h: 110, color: "#5E7347", label: "Ivy Garden Secret Wall", optionalChallengeId: "opt_l1_fanoos_chalk" },
  ],

  doors: [],
  currentZones: [],
  telegraphStrikes: [],

  // M1: Lively friendly pedestrians strolling Gulzar Market Square
  marketPedestrians: [
    { id: "l1_ped_1", name: "Villager Auntie", texture: "npc_amina", x1: 380, y1: 805, x2: 740, y2: 805, speed: 44 },
    { id: "l1_ped_2", name: "Tea Carrier", texture: "npc_worker", x1: 960, y1: 790, x2: 1420, y2: 790, speed: 48 },
    { id: "l1_ped_3", name: "Bazaar Elder", texture: "npc_elder", x1: 1160, y1: 660, x2: 1160, y2: 1020, speed: 38 },
    { id: "l1_ped_4", name: "Village Kid", texture: "npc_child", x1: 1440, y1: 690, x2: 1020, y2: 690, speed: 56 },
  ],

  // M2: Cover Bushes in Olive Grove for finding the second Truck-Art paint pattern
  coverSpots: [
    { id: "l1_bush_1", x: 1090, y: 590, radius: 42 },
    { id: "l1_bush_2", x: 1300, y: 610, radius: 42 },
    { id: "l1_bush_3", x: 1465, y: 495, radius: 42 },
    { id: "l1_bush_4", x: 1815, y: 635, radius: 42 },
    { id: "l1_bush_5", x: 1965, y: 785, radius: 42 },
  ],

  snareTraps: [],

  guards: [
    {
      id: "l1_watch_helpful",
      role: "helpful",
      missionId: 1,
      name: "Market Watchman Bilal",
      x: 640,
      y: 805,
      mood: "warm",
      dialogueText: "Morning rush is busy today! Pick up the Bread Basket outside Amina's Bakery, push the Tea & Sugar Box east onto the yellow mark, give both baskets to the shops [E], and ring the Square Market Bell [E]!",
    },
    {
      id: "l1_poacher_1",
      role: "social",
      missionId: 2,
      name: "Painter Zayd",
      x: 1125,
      y: 650,
      mood: "worried",
      resolveByTalk: true,
      moveAfterResolveX: 1125,
      moveAfterResolveY: 610,
      blockedText: "Troublemakers took two paint patterns for the Village Truck-Art Arch! Find the patterns outside Woodworker's Shop and in Olive Grove, then paint the Arch [E]!",
      resolvedText: "Once you pick up both paint patterns, step up to the Truck-Art Arch [E] and turn each painted tile upright!",
    },
    {
      id: "l1_poacher_2",
      role: "hostile",
      missionId: 2,
      speed: 78,
      chaseSpeed: 126,
      visionRange: 175,
      fovDeg: 62,
      catchMsg: "Spotted by the pattern thief in Olive Grove! Hide in bushes [Shift] or toss a pebble [Q].",
      waypoints: [
        { x: 1840, y: 530 },
        { x: 1975, y: 755 },
      ],
    },
    {
      id: "l1_road_guard",
      role: "concerned",
      missionId: 3,
      name: "Road Guard Asim",
      x: 1020,
      y: 895,
      blockRadius: 46,
      blockZone: { x: 985, y: 825, w: 55, h: 150 },
      pushBackDir: "right",
      resolveByTalk: true,
      moveAfterResolveX: 1020,
      moveAfterResolveY: 805,
      blockedText: "Hold on! Morning rush filled Market Road with rickshaws and carts! Tell me where you are going first!",
      resolvedText: "Taking medicine to Riverside Clinic? Go right through! You can dodge traffic on Market Road OR take the quiet north Prayer Hall Alley!",
    },
  ],

  // M1 (Gentle Market Rickshaws & Carts) + M3 (Busy Market Road Traffic)
  trafficHazards: [
    {
      id: "l1_m1_rickshaw_w",
      missionId: 1,
      texture: "pak_rickshaw",
      gentleOnEasy: true,
      x1: 380,
      y1: 860,
      x2: 1090,
      y2: 860,
      speed: 132,
      hitMsg: "Careful around the rickshaw! Step onto the side path or jump [Space].",
    },
    {
      id: "l1_m1_cart_e",
      missionId: 1,
      texture: "market_cart",
      gentleOnEasy: true,
      x1: 1160,
      y1: 935,
      x2: 430,
      y2: 935,
      speed: 124,
      hitMsg: "Watch out for the market cart! Stay on the path edge.",
    },
    {
      id: "l1_cart_market_w",
      missionId: 3,
      texture: "pak_rickshaw",
      x1: 420,
      y1: 855,
      x2: 1460,
      y2: 855,
      speed: 175,
      hitMsg: "Bumped a fast rickshaw! Keep to the side path or take the quiet north alley.",
    },
    {
      id: "l1_cart_market_e",
      missionId: 3,
      texture: "market_cart",
      x1: 1880,
      y1: 940,
      x2: 1080,
      y2: 940,
      speed: 188,
      hitMsg: "Watch out for the hay cart! Steer around moving carts or jump [Space].",
    },
    {
      id: "l1_cart_market_mid",
      missionId: 3,
      texture: "pak_rickshaw",
      difficultyMin: "medium",
      x1: 420,
      y1: 895,
      x2: 1850,
      y2: 895,
      speed: 198,
      hitMsg: "Fast rickshaw in the center lane! Try the quiet Prayer Hall Alley to the north!",
    },
    {
      id: "l1_cart_south",
      missionId: 3,
      texture: "market_cart",
      x1: 580,
      y1: 1525,
      x2: 1120,
      y2: 1525,
      speed: 150,
      hitMsg: "Hit by a river road cart! Wait for a clear gap.",
    },
    {
      id: "l1_cart_south_fast",
      missionId: 3,
      texture: "pak_rickshaw",
      difficultyMin: "hard",
      x1: 1220,
      y1: 1565,
      x2: 580,
      y2: 1565,
      speed: 172,
      hitMsg: "Fast rickshaw on Riverside Clinic Road! Wait for it to pass.",
    },
  ],

  critters: [
    { id: "l1_yard_goat", kind: "goat", missionId: 0, x: 645, y: 690, homeX: 645, homeY: 690, cloverX: 730, cloverY: 675, label: "Friendly Yard Goat" },
  ],

  // Courtyard Pigeons (Optional Challenge opt_l1_pigeon)
  pigeonSpots: [
    { id: "l1_pigeon_flock", x: 1210, y: 920, radius: 130, optionalChallengeId: "opt_l1_pigeon", label: "Courtyard Pigeons" },
  ],

  windStreams: [],

  // M1: Pushable Tea & Sugar Box onto the yellow mark beside Gulzar Chai Stall
  pushBlocks: [
    {
      id: "l1_spice_crate",
      missionId: 1,
      x: 500,
      y: 675,
      targetX: 650,
      targetY: 675,
      texture: "crate_stack",
      snapRadius: 32,
      label: "Tea & Sugar Box",
      placedToast: "Tea & Sugar Box parked by the stall! Now bring the Bread Basket to Gulzar Chai Stall [E]!",
    },
  ],

  // Bicycle (Mission 3)
  bicycle: { id: "l1_teal_bike", x: 1340, y: 1455, label: "Teal Village Bike" },

  missionItems: [
    {
      id: "m1_chai_parcel",
      missionId: 1,
      x: 355,
      y: 775,
      texture: "bread_basket",
      label: "Bread Basket",
    },
    {
      id: "m1_herb_basket",
      missionId: 1,
      x: 1380,
      y: 625,
      texture: "tea_parcel",
      label: "Herbal Tea Basket",
    },
    {
      id: "m3_insulin_pack",
      missionId: 3,
      x: 285,
      y: 775,
      texture: "medical_pack",
      label: "Clinic Medicine Box",
    },
  ],

  taskNodes: [
    // M1: Market Delivery (Tea & Sugar Box + Bread Basket -> Chai Stall, Herbal Tea Basket -> Bano's Market Shop, then Market Bell)
    {
      id: "l1_chai_stall",
      missionId: 1,
      order: 1,
      requiresItem: "m1_chai_parcel",
      wrongItemCheckId: "m1_herb_basket",
      wrongItemMsg: "Wrong shop! That Herbal Tea Basket goes east to Bano's Market Shop [E]!",
      requiresPushBlocks: 1,
      missingBlockMsg: "Push the Tea & Sugar Box onto the yellow mark next to Gulzar Chai Stall first!",
      missingItemMsg: "Pick up the Bread Basket outside Amina's Bakery and push the Tea & Sugar Box onto its mark first!",
      x: 780,
      y: 745,
      texture: "chai_stall",
      doneTexture: "chai_stall",
      sound: "bloom",
      verb: "Give Bread",
      label: "Gulzar Chai Stall",
      doneToast: "1 of 2 delivered at Gulzar Chai Stall! Now take the Herbal Tea Basket from North Square Alley to Bano's Market Shop [E]!",
    },
    {
      id: "l1_bano_counter",
      missionId: 1,
      order: 1,
      requiresItem: "m1_herb_basket",
      wrongItemCheckId: "m1_chai_parcel",
      wrongItemMsg: "Wrong shop! That Bread Basket goes west to Gulzar Chai Stall [E]!",
      missingItemMsg: "Pick up the Herbal Tea Basket in North Square Alley near Woodworker's Shop first!",
      x: 1660,
      y: 755,
      texture: "bano_shop_stall",
      doneTexture: "bano_shop_stall",
      sound: "bloom",
      verb: "Give Herbs",
      label: "Bano's Market Shop",
      doneToast: "2 of 2 delivered at Bano's Market Shop! Ring the Square Market Bell [E] when both shops are ready!",
    },
    {
      id: "l1_market_bell",
      missionId: 1,
      order: 2,
      requiresOrder: 2,
      missingOrderMsg: "Deliver both baskets to Gulzar Chai Stall and Bano's Market Shop first!",
      x: 1185,
      y: 730,
      texture: "beacon_post",
      doneTexture: "beacon_post_lit",
      sound: "chime",
      verb: "Ring Bell",
      label: "Square Market Bell",
      doneToast: "Morning market deliveries are done — the whole square rings with music and cheer!",
    },

    // M2: Paint the Truck-Art Village Arch (Find 2 paint patterns, then turn all 4 painted tiles upright!)
    {
      id: "l1_art_sketch_1",
      missionId: 2,
      order: 1,
      x: 1525,
      y: 445,
      texture: "clue_scroll",
      doneTexture: "bloom_garden",
      sound: "clue",
      verb: "Take Lotus Pattern",
      label: "Workshop Lotus Paint Pattern",
      doneToast: "Found the Lotus Paint Pattern outside Woodworker's Shop!",
    },
    {
      id: "l1_art_sketch_2",
      missionId: 2,
      order: 1,
      x: 1905,
      y: 555,
      texture: "clue_scroll",
      doneTexture: "bloom_garden",
      sound: "clue",
      verb: "Take Peacock Pattern",
      label: "Grove Peacock Paint Pattern",
      doneToast: "Found the Peacock Paint Pattern in Olive Grove! Go back to the Truck-Art Arch [E]!",
    },
    {
      id: "l1_truck_art_arch",
      missionId: 2,
      order: 2,
      requiresOrder: 2,
      missingOrderMsg: "Find both paint patterns (by Woodworker's Shop and in Olive Grove) first!",
      x: 1200,
      y: 645,
      texture: "truck_art_arch",
      doneTexture: "truck_art_arch_lit",
      puzzleId: "truck_art_m2",
      puzzleTitle: "Gulzar Bazaar Truck-Art Arch",
      puzzleSubtitle: "Tap each tile (or press 1–4) to turn every painted tile upright!",
      sound: "beacon",
      verb: "Paint Arch",
      label: "Truck-Art Village Arch",
      doneToast: "Truck-Art Village Arch painted in bright gold, turquoise, and rose!",
    },

    // M3: Clinic Medicine Box safely to Riverside Clinic
    {
      id: "l1_clinic_dropoff",
      missionId: 3,
      x: 1590,
      y: 1405,
      texture: "beacon_post",
      doneTexture: "beacon_post_lit",
      sound: "beacon",
      autoTouch: true,
      requiresItem: "m3_insulin_pack",
      missingItemMsg: "Pick up the Clinic Medicine Box outside Amina's Bakery & Health Post first!",
      verb: "Give Medicine",
      label: "Riverside Clinic",
      doneToast: "Clinic Medicine Box delivered safely — street lamps glow and Kite Hills is open!",
    },
  ],

  missionRules: {
    1: { pushBlocks: 1, taskNodes: 3, rewardLanternId: "lantern_01", dialogueKey: "aqueduct_restored" },
    2: { taskNodes: 3, rewardLanternId: "lantern_02", dialogueKey: "mill_powered" },
    3: { taskNodes: 1, rewardLanternId: "lantern_03", dialogueKey: "beacons_lit" },
  },

  deliveryTargets: [],

  npcs: [
    { id: "npc_amina_l1", name: "Nurse Amina · آمنہ", x: 310, y: 640, texture: "npc_amina", dialogueText: "Good morning! Push the Tea & Sugar Box onto its yellow mark, take the Bread Basket to Gulzar Chai Stall, take the Herbal Tea Basket to Bano's Market Shop, then ring the Square Market Bell [E]!" },
    { id: "npc_hamza_l1", name: "Artist Hamza · حمزہ", x: 1170, y: 860, texture: "npc_child", dialogueText: "Troublemakers scattered two paint patterns for our Truck-Art Arch! Check outside Woodworker's Shop and sneak into Olive Grove [Shift]/[Q], then tap the Arch [E] to turn the painted tiles upright!" },
    { id: "npc_karim_l1", name: "Woodworker Karim · کریم", x: 1530, y: 340, texture: "npc_worker", dialogueText: "Morning rush filled Market Road with rickshaws and carts! You can always slip through our quiet Prayer Hall Alley behind the shops." },
    { id: "npc_sign_l1", name: "Medic Tariq", x: 1620, y: 1525, texture: "npc_elder", dialogueText: "Riverside Clinic needs medicine right away! Pick up the Clinic Medicine Box outside Amina's Bakery, hop on the Teal Village Bike [E], and ride safely here!" },
  ],

  clues: [
    { id: "m1_square_footprints", missionId: 1, x: 480, y: 745, texture: "clue_footprint" },
    { id: "m1_house_door_note", missionId: 1, x: 350, y: 760, texture: "clue_scroll" },
    { id: "m1b_pinwheel_note", missionId: 2, x: 1030, y: 710, texture: "clue_scroll" },
    { id: "m1b_kite_ribbon", missionId: 2, x: 1750, y: 690, texture: "clue_footprint" },
    { id: "m1c_tea_order", missionId: 3, x: 1510, y: 1405, texture: "clue_scroll" },
    { id: "m1c_trail_sign", missionId: 3, x: 1295, y: 500, texture: "clue_scroll" },
  ],

  lanterns: [
    { id: "lantern_01", missionId: 1, x: 310, y: 700, rewardLocked: true },
    { id: "lantern_02", missionId: 2, x: 1240, y: 820, rewardLocked: true },
    { id: "lantern_03", missionId: 3, x: 1200, y: 745, rewardLocked: true },
  ],

  fragments: [
    { id: "frag_l1_1", x: 220, y: 310 },
    { id: "frag_l1_2", x: 1705, y: 1515 },
    { id: "frag_l1_3", x: 2320, y: 550 },
  ],

  coins: [
    { id: "c_l1_1", x: 400, y: 890 }, { id: "c_l1_2", x: 560, y: 890 }, { id: "c_l1_3", x: 740, y: 890 },
    { id: "c_l1_4", x: 960, y: 760 }, { id: "c_l1_5", x: 1120, y: 760 }, { id: "c_l1_6", x: 1300, y: 760 },
    { id: "c_l1_7", x: 520, y: 650 }, { id: "c_l1_8", x: 520, y: 450 }, { id: "c_l1_9", x: 1200, y: 520 },
    { id: "c_l1_10", x: 1200, y: 340 }, { id: "c_l1_11", x: 1940, y: 680 }, { id: "c_l1_12", x: 1940, y: 960 },
    { id: "c_l1_13", x: 1190, y: 1320 }, { id: "c_l1_14", x: 920, y: 1500 }, { id: "c_l1_15", x: 1350, y: 1500 },
    { id: "c_l1_16", x: 2290, y: 510 }, { id: "c_l1_17", x: 2340, y: 510 }, { id: "c_l1_18", x: 2160, y: 880 },
  ],

  chimeBells: [],

  worldEffects: [
    { id: "we_l1_m1_a", missionId: 1, kind: "bunting", x: 640, y: 720, label: "Chai Stall Garland" },
    { id: "we_l1_m1_b", missionId: 1, kind: "garden", x: 840, y: 740, label: "Market Marigolds" },
    { id: "we_l1_m2_a", missionId: 2, kind: "bunting", x: 1060, y: 620, label: "West Square Truck Bunting" },
    { id: "we_l1_m2_b", missionId: 2, kind: "bunting", x: 1340, y: 620, label: "East Square Truck Bunting" },
    { id: "we_l1_m3_a", missionId: 3, kind: "lamp", x: 1040, y: 740, label: "Square Streetlamp West" },
    { id: "we_l1_m3_b", missionId: 3, kind: "lamp", x: 1360, y: 740, label: "Square Streetlamp East" },
  ],

  chests: [
    { id: "chest_l1_ivy", x: 2330, y: 590, coins: 35, label: "Ivy Courtyard Chest" },
    { id: "chest_l1_tea", x: 1690, y: 1575, coins: 30, label: "Tea Garden Chest" },
    { id: "chest_l1_noor", x: 880, y: 240, coins: 30, label: "Prayer Hall Gift Box" },
  ],

  checkpoints: [
    { id: "l1_cp_west", x: 480, y: 840, label: "Amina's Bakery Plaza" },
    { id: "l1_cp_square", x: 1180, y: 920, label: "Gulzar Square" },
    { id: "l1_cp_river", x: 1190, y: 1470, label: "Riverside Road" },
  ],

  regionPortals: [
    {
      id: "gate_l1_to_l2",
      x: 2440,
      y: 890,
      targetLevelId: 2,
      targetSpawn: { x: 160, y: 890 },
      unlockMissionRequired: 3,
      label: "East Hill Trail -> Whispering Kite Hills",
    },
  ],

  signboards: [
    { x: 1105, y: 685, text: "گلزار چوک · Gulzar Bazaar Square" },
    { x: 1590, y: 1418, text: "طبی امداد · Riverside Clinic" },
    { x: 2380, y: 810, text: "پتنگ پہاڑیاں -> Kite Hills" },
  ],

  decorProps: [
    { x: 240, y: 1015, texture: "flower_patch" },
    { x: 340, y: 455, texture: "flower_patch" },
    { x: 640, y: 455, texture: "flower_patch" },
    { x: 1105, y: 135, texture: "flower_patch" },
    { x: 1295, y: 135, texture: "flower_patch" },
    { x: 1880, y: 385, texture: "flower_patch" },
    { x: 2180, y: 390, texture: "flower_patch" },
    { x: 2290, y: 970, texture: "flower_patch" },
    { x: 320, y: 1580, texture: "flower_patch" },
    { x: 1890, y: 1590, texture: "flower_patch" },
    { x: 2280, y: 1560, texture: "flower_patch" },
    { x: 840, y: 1040, texture: "village_bazaar_rug" },
    { x: 1580, y: 760, texture: "village_bazaar_rug" },
    { x: 1250, y: 860, texture: "village_bazaar_rug" },
  ],

  scenery: [
    { x: 120, y: 260, texture: "gulzar_neem_tree" }, { x: 600, y: 220, texture: "gulzar_neem_tree" },
    { x: 120, y: 430, texture: "olive_tree" }, { x: 380, y: 130, texture: "olive_tree" },
    { x: 1820, y: 220, texture: "olive_tree" }, { x: 2350, y: 240, texture: "gulzar_neem_tree" },
    { x: 2110, y: 200, texture: "olive_tree" }, { x: 2420, y: 1080, texture: "gulzar_neem_tree" },
    { x: 260, y: 1120, texture: "gulzar_neem_tree" }, { x: 160, y: 1520, texture: "gulzar_neem_tree" },
    { x: 2390, y: 1510, texture: "olive_tree" }, { x: 1960, y: 1080, texture: "olive_tree" },
    { x: 1050, y: 860, texture: "garden_fountain" }, { x: 1380, y: 920, texture: "village_bench" },
    { x: 740, y: 1080, texture: "village_bench" }, { x: 1580, y: 1090, texture: "village_bench" },
    { x: 230, y: 1470, texture: "village_bench" }, { x: 2120, y: 1490, texture: "village_bench" },
    { x: 960, y: 1040, texture: "village_lamp" }, { x: 1420, y: 1040, texture: "village_lamp" },
    { x: 580, y: 785, texture: "village_lamp" }, { x: 1980, y: 740, texture: "village_lamp" },
    { x: 435, y: 1445, texture: "village_lamp" }, { x: 1305, y: 1435, texture: "village_lamp" },
    { x: 1050, y: 1310, texture: "watermill_base" },
    { x: 1390, y: 455, texture: "truck_art_easel" },
    { x: 235, y: 600, texture: "gulzar_matka_stand" },
    { x: 1315, y: 240, texture: "gulzar_matka_stand" },
    { x: 980, y: 740, texture: "gulzar_planter" },
    { x: 1400, y: 740, texture: "gulzar_planter" },
    { x: 640, y: 410, texture: "gulzar_planter" },
    { x: 1105, y: 410, texture: "gulzar_planter" },
    { x: 2040, y: 720, texture: "gulzar_planter" },
    { x: 640, y: 750, texture: "chai_stall" },
    { x: 890, y: 745, texture: "market_stall" },
    { x: 1470, y: 745, texture: "spice_stall" },
    { x: 170, y: 1055, texture: "gulzar_charpoy" },
    { x: 2240, y: 1060, texture: "gulzar_charpoy" },
    { x: 2080, y: 1620, texture: "gulzar_charpoy" },
    { x: 220, y: 1620, texture: "wooden_fence" },
    { x: 310, y: 1620, texture: "wooden_fence" },
    { x: 2240, y: 1630, texture: "wooden_fence" },
    { x: 2330, y: 1630, texture: "wooden_fence" },
    { x: 2290, y: 690, texture: "wooden_fence" },
  ],
};
