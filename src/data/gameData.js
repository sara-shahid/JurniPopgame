import heroinePortraitImg from "../assets/images/heroine_portrait_1795245174780.webp";
import mikoPortraitImg from "../assets/images/miko_portrait_1795245173726.webp";
import openingTerraceImg from "../assets/images/opening_bazaar_terrace_1795248336810.webp";
import heroineFullBodyImg from "../assets/images/heroine_fullbody_1795248315560.webp";
import mikoFullBodyImg from "../assets/images/miko_fullbody_1795248314947.webp";
import envMission1Img from "../assets/images/env_mission1_rooftops_1795253136982.webp";
import envMission2Img from "../assets/images/env_mission2_cloth_lane_1795253136899.webp";
import envMission3Img from "../assets/images/env_mission3_godown_1795253137356.webp";
import storySunsetImg from "../assets/images/story_bazaar_sunset_1795253136974.webp";
import {
  RESCUE_KEY_ACHIEVEMENTS,
  RESCUE_KEY_MILESTONES,
  getRescueKeyRewardForAchievement,
  getRescueKeyRewardForMission,
} from "../game/missionGuide.js";

export {
  RESCUE_KEY_ACHIEVEMENTS,
  RESCUE_KEY_MILESTONES,
  getRescueKeyRewardForAchievement,
  getRescueKeyRewardForMission,
};

export const REWARDED_AD_REWARDS = [
  {
    id: "rescue_key",
    letter: "A",
    title: "Rescue Key (+1)",
    description: "Skip one hard obstacle right away.",
  },
  {
    id: "extra_heart",
    letter: "B",
    title: "Extra Heart (+1 ♥)",
    description: "Get 1 heart back (up to your max hearts).",
  },
  {
    id: "hint_boost",
    letter: "C",
    title: "Hint Boost",
    description: "Opens full step-by-step instructions and map glow for this step.",
  },
  {
    id: "bonus_coins",
    letter: "D",
    title: "Bonus Coins (+40)",
    description: "Adds 40 gold coins for outfits and trims.",
  },
];

export const ASSETS = {
  openingTerrace: openingTerraceImg,
  storySunset: storySunsetImg,
  envMission1: envMission1Img,
  envMission2: envMission2Img,
  envMission3: envMission3Img,
  heroinePortrait: heroinePortraitImg,
  mikoPortrait: mikoPortraitImg,
  heroineFullBody: heroineFullBodyImg,
  mikoFullBody: mikoFullBodyImg,
};

export const PALETTE = {
  sandstone: "#DFC498",
  creamIvory: "#F4EBDD",
  warmUmber: "#2A1E17",
  woodBrown: "#5C3D28",
  terracotta: "#C56B4B",
  mutedTeal: "#3E7180",
  oliveGreen: "#5E7347",
  antiqueGold: "#E8B45B",
  costumeNavy: "#1E3046",
};

export const DIFFICULTIES = {
  easy: {
    id: "easy",
    label: "Easy",
    subtitle: "Gentle & friendly",
    hazardSpeed: 0.78,
    currentSpeed: 0.72,
    guardSpeed: 0.80,
    guardDetect: 0.75,
    guardPauseMult: 1.30,
    fanoosExposeMult: 1.22,
    footNoiseMult: 0.84,
    snareHoldMs: 680,
    boarPawMs: 1550,
    boarChargeMult: 0.82,
    boarStunMs: 2350,
    boarAggroMult: 0.86,
    thinIceCrackMs: 1150,
    thinIceReformMs: 4200,
    smokeDrain: 14,
    smokeRecover: 34,
    coldMult: 0.70,
    telegraphWarnMs: 1550,
    telegraphIntervalMult: 0.82,
    windStrengthMult: 0.75,
    windWarnMs: 1800,
    windBlowMs: 1900,
    windCalmMult: 1.25,
    tideCycleMult: 0.82,
    tideHighThreshold: 0.66,
    timerMultiplier: 1.35,
    checkpointLimit: 3,
    hintFrequency: "Extra help",
    description: "3 save points, slower guards and carts, calmer waves and wind, and extra time on ice and waves.",
  },
  medium: {
    id: "medium",
    label: "Medium",
    subtitle: "Balanced adventure",
    hazardSpeed: 1.0,
    currentSpeed: 1.0,
    guardSpeed: 1.0,
    guardDetect: 1.0,
    guardPauseMult: 1.0,
    fanoosExposeMult: 1.38,
    footNoiseMult: 1.0,
    snareHoldMs: 1150,
    boarPawMs: 1150,
    boarChargeMult: 1.0,
    boarStunMs: 1800,
    boarAggroMult: 1.0,
    thinIceCrackMs: 820,
    thinIceReformMs: 5000,
    smokeDrain: 20,
    smokeRecover: 26,
    coldMult: 1.0,
    telegraphWarnMs: 1280,
    telegraphIntervalMult: 1.0,
    windStrengthMult: 1.0,
    windWarnMs: 1450,
    windBlowMs: 2400,
    windCalmMult: 1.0,
    tideCycleMult: 1.0,
    tideHighThreshold: 0.58,
    timerMultiplier: 1.0,
    checkpointLimit: 2,
    hintFrequency: "Normal help",
    description: "2 save points, steady danger speed, and balanced puzzles that need focus.",
  },
  hard: {
    id: "hard",
    label: "Hard",
    subtitle: "Skilled challenge",
    hazardSpeed: 1.28,
    currentSpeed: 1.32,
    guardSpeed: 1.24,
    guardDetect: 1.32,
    guardPauseMult: 0.72,
    fanoosExposeMult: 1.54,
    footNoiseMult: 1.18,
    snareHoldMs: 1550,
    boarPawMs: 820,
    boarChargeMult: 1.26,
    boarStunMs: 1350,
    boarAggroMult: 1.20,
    thinIceCrackMs: 560,
    thinIceReformMs: 5800,
    smokeDrain: 28,
    smokeRecover: 20,
    coldMult: 1.32,
    telegraphWarnMs: 980,
    telegraphIntervalMult: 1.22,
    windStrengthMult: 1.30,
    windWarnMs: 1100,
    windBlowMs: 2950,
    windCalmMult: 0.78,
    tideCycleMult: 1.22,
    tideHighThreshold: 0.50,
    timerMultiplier: 0.85,
    checkpointLimit: 1,
    hintFrequency: "Short tips",
    description: "1 save point, extra patrols, faster ice cracks and waves, and strong gusts that reward good timing.",
  },
};

export const LEVELS = [
  {
    id: 1,
    name: "Gulzar Village",
    urduLabel: "گلزار گاؤں",
    subtitle: "Busy market rickshaws, Pakistani truck-art arches, chai stalls, and clinic bike rides.",
    badge: "Level 1",
    timeLabel: "Morning Breeze",
    image: envMission1Img,
    missionIds: [1, 2, 3],
    unlockRule: "Open from the start",
    connectedTo: [2],
    atlasPos: { x: 14, y: 64 },
    landmarks: ["Amina's Bakery & Chai Stall", "Gulzar Village Square", "Truck-Art Arch & Olive Grove", "Riverside Clinic"],
  },
  {
    id: 2,
    name: "Whispering Kite Hills",
    urduLabel: "پتنگ پہاڑیاں",
    subtitle: "Flying kites through wind rings, spinning wind vanes, hillside rescue, and a guarded wood yard.",
    badge: "Level 2",
    timeLabel: "Breezy Terrace",
    image: storySunsetImg,
    missionIds: [4, 5, 6],
    unlockRule: "Finish Level 1 (or Mission 3)",
    connectedTo: [1, 3],
    atlasPos: { x: 32, y: 40 },
    landmarks: ["Kite Breeze Trail", "Chime Terrace & Wind Vanes", "Guarded Wood Yard", "South Canal Steps"],
  },
  {
    id: 3,
    name: "Lotus Canal & Giant Orchard",
    urduLabel: "کنول نہر اور آم باغ",
    subtitle: "Floating giant lily pads, canal water gates, Night-Lotus paths, and wild boars.",
    badge: "Level 3",
    timeLabel: "Golden Afternoon",
    image: envMission2Img,
    missionIds: [7, 8, 9],
    unlockRule: "Finish Level 2 (or Mission 6)",
    connectedTo: [2, 4],
    atlasPos: { x: 50, y: 62 },
    landmarks: ["Giant Lily Pad Ferry", "Canal Water Gates", "Lotus Pond & Island", "Mango Orchard & Sunset Pier"],
  },
  {
    id: 4,
    name: "Sunset Tidepools",
    urduLabel: "غروب ساحل",
    subtitle: "Clear water depth posts, rising beach waves, dark-beach turtle rescue, and a hidden cove storehouse.",
    badge: "Level 4",
    timeLabel: "Warm Sunset",
    image: envMission2Img,
    missionIds: [10, 11, 12],
    unlockRule: "Finish Level 3 (or Mission 9)",
    connectedTo: [3, 5],
    atlasPos: { x: 67, y: 74 },
    landmarks: ["Coral Beach Water Post", "Dry Middle Sand Path", "Turtle Beach", "Cove Storehouse & Lift"],
  },
  {
    id: 5,
    name: "Crystal Frost Ridge",
    urduLabel: "برفیلی چوٹی",
    subtitle: "Smooth slippery ice, warm fire pots, rolling snowballs, stone shelters, and warm caves.",
    badge: "Level 5",
    timeLabel: "Frosty Dusk",
    image: envMission3Img,
    missionIds: [13, 14, 15],
    unlockRule: "Finish Level 4 (or Mission 12)",
    connectedTo: [4, 6],
    atlasPos: { x: 76, y: 36 },
    landmarks: ["Crystal Pond Ice & Warmth Lodge", "Snowball Chutes & Stone Shelters", "Warm Crystal Cave", "Windy Ridge Lift"],
  },
  {
    id: 6,
    name: "Sky-Terrace Citadel",
    urduLabel: "آسمانی قلعہ",
    subtitle: "Sun mirror light puzzles, floating sky platforms, storm safety, and Summit Sky Lamps.",
    badge: "Level 6",
    timeLabel: "Starlit Citadel",
    image: openingTerraceImg,
    missionIds: [16, 17, 18],
    unlockRule: "Finish Level 5 (or Mission 15)",
    connectedTo: [5, 1],
    atlasPos: { x: 88, y: 18 },
    landmarks: ["Sun Mirrors & Sky Bridge", "Floating Sky Platforms", "Power Switch & Water Drain", "Summit Mirrors & Sky Lamps"],
  },
];

export const ACHIEVEMENT_HEALTH_REWARDS = {
  first_clue: {
    id: "first_clue",
    type: "heal",
    healAmount: 1,
    fullRefill: false,
    permanentMaxBonus: 0,
    badgeLabel: "+1 Missing Heart",
    toastLabel: "+1 Heart healed!",
  },
  first_lantern: {
    id: "first_lantern",
    type: "heal",
    healAmount: 1,
    fullRefill: false,
    permanentMaxBonus: 0,
    badgeLabel: "+1 Missing Heart",
    toastLabel: "+1 Heart healed!",
  },
  rescue_line_leap: {
    id: "rescue_line_leap",
    type: "heal",
    healAmount: 1,
    fullRefill: false,
    permanentMaxBonus: 0,
    badgeLabel: "+1 Missing Heart",
    toastLabel: "+1 Heart healed!",
  },
  fanoos_seeker: {
    id: "fanoos_seeker",
    type: "heal",
    healAmount: 1,
    fullRefill: false,
    permanentMaxBonus: 0,
    badgeLabel: "+1 Missing Heart",
    toastLabel: "+1 Heart healed!",
  },
  coin_hunter: {
    id: "coin_hunter",
    type: "heal",
    healAmount: 1,
    fullRefill: false,
    permanentMaxBonus: 0,
    badgeLabel: "+1 Missing Heart",
    toastLabel: "+1 Heart healed!",
  },
  secret_finder: {
    id: "secret_finder",
    type: "full_refill",
    healAmount: 6,
    fullRefill: true,
    permanentMaxBonus: 0,
    badgeLabel: "Full Heart Refill",
    toastLabel: "All hearts refilled!",
  },
  shadow_walker: {
    id: "shadow_walker",
    type: "full_refill",
    healAmount: 6,
    fullRefill: true,
    permanentMaxBonus: 0,
    badgeLabel: "Full Heart Refill",
    toastLabel: "All hearts refilled!",
  },
  merchant_rescued: {
    id: "merchant_rescued",
    type: "max_plus_one",
    healAmount: 6,
    fullRefill: true,
    permanentMaxBonus: 1,
    badgeLabel: "+1 Extra Max Heart (Max 6) & Full Refill",
    toastLabel: "+1 Max Heart (Max 6) & Full Refill!",
  },
  fragment_collector: {
    id: "fragment_collector",
    type: "full_refill",
    healAmount: 6,
    fullRefill: true,
    permanentMaxBonus: 0,
    badgeLabel: "Full Heart Refill",
    toastLabel: "All hearts refilled!",
  },
  all_lanterns_restored: {
    id: "all_lanterns_restored",
    type: "full_refill",
    healAmount: 6,
    fullRefill: true,
    permanentMaxBonus: 0,
    badgeLabel: "Full Heart Refill (6/6)",
    toastLabel: "All 6 hearts refilled!",
  },
};

export function getAchievementHealthReward(achId) {
  return ACHIEVEMENT_HEALTH_REWARDS[achId] || null;
}

export function computeMaxLivesForProgress(arg = {}, completedArg, freeRoamArg) {
  const opts =
    arg && typeof arg === "object" && !Array.isArray(arg)
      ? arg
      : {
          levelId: arg,
          completedMissions: completedArg,
          freeRoamFestival: freeRoamArg,
        };
  const {
    completedMissions = [],
    levelId = 1,
    freeRoamFestival = false,
    unlockedAchievements = [],
    claimedAchievementRewards = null,
  } = opts;

  const completedArr = Array.isArray(completedMissions)
    ? completedMissions.map(Number).filter((n) => Number.isInteger(n) && n >= 1 && n <= 18)
    : completedMissions instanceof Set
    ? Array.from(completedMissions).map(Number).filter((n) => Number.isInteger(n) && n >= 1 && n <= 18)
    : [];

  let highestUnlockedLevel = Math.max(1, Math.min(6, Number(levelId) || 1));
  for (const mId of completedArr) {
    const unlockedLvl = mId % 3 === 0 ? Math.min(6, mId / 3 + 1) : Math.ceil(mId / 3);
    if (unlockedLvl > highestUnlockedLevel) {
      highestUnlockedLevel = unlockedLvl;
    }
  }

  let baseHearts = 3;
  if (freeRoamFestival || highestUnlockedLevel >= 6) {
    baseHearts = 6;
  } else if (highestUnlockedLevel >= 5) {
    baseHearts = 5;
  } else if (highestUnlockedLevel >= 3) {
    baseHearts = 4;
  }

  const achList = Array.isArray(claimedAchievementRewards)
    ? claimedAchievementRewards
    : claimedAchievementRewards instanceof Set
    ? Array.from(claimedAchievementRewards)
    : Array.isArray(unlockedAchievements)
    ? unlockedAchievements
    : unlockedAchievements instanceof Set
    ? Array.from(unlockedAchievements)
    : [];

  let achBonus = 0;
  for (const achId of achList) {
    const reward = ACHIEVEMENT_HEALTH_REWARDS[achId];
    if (reward?.permanentMaxBonus) {
      achBonus = Math.min(1, achBonus + reward.permanentMaxBonus);
    }
  }

  return Math.max(3, Math.min(6, baseHearts + achBonus));
}

export function canSwimForProgress(arg = {}, completedArg, freeRoamArg) {
  const opts =
    arg && typeof arg === "object" && !Array.isArray(arg)
      ? arg
      : {
          levelId: arg,
          completedMissions: completedArg,
          freeRoamFestival: freeRoamArg,
        };
  const { levelId = 1, completedMissions = [], freeRoamFestival = false } = opts;
  const hasL2Done = Array.isArray(completedMissions)
    ? completedMissions.includes(6)
    : completedMissions instanceof Set
    ? completedMissions.has(6)
    : false;
  return Boolean(freeRoamFestival || Number(levelId) >= 3 || hasL2Done);
}

export const MISSIONS = [
  // LEVEL 1 — GULZAR VILLAGE
  {
    id: 1,
    levelId: 1,
    slot: 1,
    title: "Market Delivery Challenge",
    activityType: "2 Basket Deliveries, Tea Box & Bell",
    timeOfDay: "morning",
    timeLabel: "Morning Breeze",
    subtitle: "Busy rickshaws fill Gulzar Market Road! Pick up the Bread Basket outside Amina's Bakery for Gulzar Chai Stall, take the Herbal Tea Basket from North Square Alley to Bano's Market Shop, push the Tea & Sugar Box onto its mark, and ring the Square Market Bell [E]!",
    worldChange: "Gulzar Chai Stall and Bano's Market Shop open with bright garlands and music!",
    choiceTip: "Give the Bread Basket to Gulzar Chai Stall and the Herbal Tea Basket to Bano's Market Shop east!",
    location: "Amina's Bakery & Gulzar Square",
    lanternIds: ["lantern_01"],
    requiredClues: ["m1_square_footprints", "m1_house_door_note"],
    hintText: "Push the Tea & Sugar Box east onto its yellow mark, give the Bread Basket to Gulzar Chai Stall [E], give the Herbal Tea Basket to Bano's Market Shop [E], and ring the Square Market Bell [E].",
  },
  {
    id: 2,
    levelId: 1,
    slot: 2,
    title: "Restore the Truck-Art Workshop",
    activityType: "Paint Patterns, Sneak & Arch Puzzle",
    timeOfDay: "morning",
    timeLabel: "Morning Breeze",
    subtitle: "Mischief-makers scattered two paint patterns for Gulzar's Truck-Art Arch! Talk to Artist Hamza, pick up the Lotus Paint Pattern by Woodworker's Shop, sneak [Shift] past Painter Zayd in Olive Grove for the Peacock Paint Pattern, and fix the 4-tile Arch Puzzle [E]!",
    worldChange: "The Truck-Art Village Arch shines in bright turquoise, rose, and gold across Gulzar Square!",
    choiceTip: "Hide in bushes [Shift] and toss pebbles [Q] to slip past Painter Zayd, then tap each Arch tile (or press 1–4) until every painted tile stands upright.",
    location: "Gulzar Square & Olive Grove",
    lanternIds: ["lantern_02"],
    requiredClues: ["m1b_pinwheel_note", "m1b_kite_ribbon"],
    hintText: "Talk to Artist Hamza, collect both paint patterns (Woodworker's Shop & Olive Grove), then press [E] at the Truck-Art Arch to turn all 4 painted tiles upright.",
  },
  {
    id: 3,
    levelId: 1,
    slot: 3,
    title: "Deliver Clinic Medicine",
    activityType: "Bike Ride, Medicine Box & Quiet Alley",
    timeOfDay: "morning",
    timeLabel: "Morning Breeze",
    subtitle: "Riverside Clinic urgently needs medicine during the morning market rush! Ride the Teal Village Bike [E], talk to Road Guard Asim, pick up the Clinic Medicine Box outside Amina's Bakery, and deliver it safely to Riverside Clinic!",
    worldChange: "Riverside Clinic gets its medicine, streetlamps glow, and Whispering Kite Hills opens!",
    choiceTip: "Ride the Teal Village Bike [E], pick up the Clinic Medicine Box outside Amina's Bakery, and weave past busy carts or take the quiet north Prayer Hall Alley!",
    location: "Market Road, Alley & Clinic",
    lanternIds: ["lantern_03"],
    requiredClues: ["m1c_tea_order", "m1c_trail_sign"],
    hintText: "Ride the Teal Village Bike [E], talk to Road Guard Asim, pick up the Clinic Medicine Box outside Amina's Bakery, and bring it to Riverside Clinic [E].",
  },

  // LEVEL 2 — WHISPERING KITE HILLS
  {
    id: 4,
    levelId: 2,
    slot: 1,
    title: "Rescue Tangled Kites",
    activityType: "Untangle 3 Kites & Breeze Rings",
    timeOfDay: "afternoon",
    timeLabel: "Breezy Terrace",
    subtitle: "Strong gusts tangled 3 village kites in the hill trees! Untangle all 3 Stuck Kites [E] along the trail, fly your Yellow Kite [E] through 3 Breeze Rings (press [Q] to pull the string), and ring the Terrace Kite Chime Post [E]!",
    worldChange: "Freed kites dance over Kite Hills and wildflowers bloom along the path!",
    choiceTip: "Untangle all 3 stuck kites along the hillside path [E], fly your Yellow Kite [E] through all 3 Breeze Rings, then ring the Terrace Kite Chime Post [E].",
    location: "Kite Breeze Trail & Chime Terrace",
    lanternIds: ["lantern_04"],
    requiredClues: ["m2_tariq_testimony", "m2a_tortoise_clover"],
    hintText: "Untangle 3 Stuck Kites [E], fly the Yellow Kite [E] through 3 Breeze Rings, and ring the Terrace Kite Chime Post [E].",
  },
  {
    id: 5,
    levelId: 2,
    slot: 2,
    title: "Windmill Challenge",
    activityType: "3 Ordered Windmills, Kite & Hikers",
    timeOfDay: "afternoon",
    timeLabel: "Breezy Terrace",
    subtitle: "Watch the Wind Vanes before the wind changes direction! Spin the 3 Hill Windmills in order (#1 -> #2 -> #3) [E], fly the Red Kite through 3 Ridge Wind Rings, warn both Hikers [E] out of the smoke, and raise the Safe Flag at Lookout Hut [E]!",
    worldChange: "Hill windmills spin smoothly, hikers reach clean air, and Lookout banners fly!",
    choiceTip: "Turn Windmills #1, #2, and #3 in uphill order [E], watch Wind Vanes when gusts shift as you fly through 3 rings, warn both hikers [E], and raise the Safe Flag!",
    location: "Lookout Ridge & Windmills",
    lanternIds: ["lantern_05"],
    requiredClues: ["m2_haveli_mural", "m2b_chime_carving"],
    hintText: "Spin Hill Windmills #1 -> #2 -> #3 [E], fly the Red Kite through 3 Ridge Rings, warn both Hikers [E], and raise the Safe Flag at Lookout Safe Post [E].",
  },
  {
    id: 6,
    levelId: 2,
    slot: 3,
    title: "Kite Festival Race",
    activityType: "Timed Kite Race & Wood Yard",
    timeOfDay: "afternoon",
    timeLabel: "Breezy Terrace",
    subtitle: "Start the Kite Race [E] and fly through Festival Gates #1 -> #2 -> #3 in order before the clock runs out! Then open the Side Yard Latch [E], free the Trapped Songbirds [E], open the Hidden Wood Wall [F] for the Fake Wood Book, and give it to Ranger Salma [E]!",
    worldChange: "Songbirds fill the sky, tree cutting stops, and Burka Avenger learns to swim in Lotus Canal!",
    choiceTip: "Press [E] at Ranger Salma's Kite Race pad to start the clock and fly through Gates #1 -> #2 -> #3 in order, then use bushes [Shift] and pebbles [Q] inside the Wood Yard!",
    location: "Festival Course & Wood Yard",
    lanternIds: ["lantern_06"],
    requiredClues: ["m2c_greenhouse_keynote", "m2c_jasmine_trail"],
    hintText: "Fly the Kite Race through Gates #1 -> #2 -> #3 in order, open the Side Yard Latch [E], free the Songbirds [E], open the Hidden Wood Wall [F], and give the Fake Wood Book to Ranger Salma [E].",
  },

  // LEVEL 3 — LOTUS CANAL & GIANT ORCHARD
  {
    id: 7,
    levelId: 3,
    slot: 1,
    title: "Repair the Broken Canal",
    activityType: "Seal Canal Breaks, Rope & Winches",
    timeOfDay: "golden",
    timeLabel: "Golden Afternoon",
    subtitle: "Swimming is ready! Fast water broke two canal banks and shook the North Bridge. Seal both Broken Canal Banks [E] (west dock & Lotus Island), tie the Ferry Rope [E] FIRST, then pull both Bridge Winches [E]!",
    worldChange: "Canal banks are sealed, the North Bridge locks tight, and ferries glide smoothly!",
    choiceTip: "Ride Giant Lily Pads or swim across [C], seal both Broken Canal Banks [E], tie the Ferry Rope [E] on Lotus Island, and pull both Bridge Winches [E].",
    location: "West Canal & Lotus Island",
    lanternIds: ["lantern_07"],
    requiredClues: ["m3_dock_manifest", "m3_barge_mark"],
    hintText: "Seal both Broken Canal Banks [E], tie the Ferry Rope [E] on Lotus Island, and pull both Bridge Winches [E].",
  },
  {
    id: 8,
    levelId: 3,
    slot: 2,
    title: "Save the Floating Ducklings",
    activityType: "Rescue 3 Ducklings, Gates & Pipe",
    timeOfDay: "golden",
    timeLabel: "Golden Afternoon",
    subtitle: "Three ducklings drifted into the dirty canal! Rescue all 3 Canal Ducklings [E] to the Lotus Island Nest, turn the West Canal Water Gate [E], bloom 3 Night-Lotus buds [F], show Kamran the Purple Water Sample, shut the Dirty Pipe Valve [E], and open the Clean Water Gate [E]!",
    worldChange: "Every duckling rests safely in the Lotus Nest and clean blue water fills Lotus Pond!",
    choiceTip: "Swim or step across Night-Lotus pads [F] to rescue all 3 ducklings to the Safe Nest, close the West Canal Water Gate, shut the Dirty Pipe Valve [E], and open the Clean Water Gate!",
    location: "Canal Gates & Lotus Island",
    lanternIds: ["lantern_08"],
    requiredClues: ["m3b_lotus_journal", "m3b_island_sign"],
    hintText: "Rescue all 3 Canal Ducklings into the Safe Nest, turn the West Canal Water Gate [E], bloom 3 Night-Lotus buds [F], shut the Dirty Pipe Valve [E], and open the Clean Water Gate [E].",
  },
  {
    id: 9,
    levelId: 3,
    slot: 3,
    title: "Water the Mango Orchard",
    activityType: "Water Gate, 3 Channels & Boars",
    timeOfDay: "golden",
    timeLabel: "Golden Afternoon",
    subtitle: "Open the East Canal Water Gate [E] to send fresh water across, cross into Mango Orchard to open all 3 Mango Watering Channels [E], guide both Wild Boars onto green clover with pebbles [Q], and ring the All-Clear Post [E]!",
    worldChange: "Fresh water turns Mango Orchard green, boars munch clover happily, and Sunset Pier opens!",
    choiceTip: "Open the East Canal Water Gate [E] first before opening the 3 Mango Watering Channels [E], then toss pebbles [Q] onto clover beside each boar!",
    location: "East Canal & Mango Orchard",
    lanternIds: ["lantern_09"],
    requiredClues: ["m3c_mango_grove", "m3c_otter_dock"],
    hintText: "Open the East Canal Water Gate [E], open all 3 Mango Watering Channels [E], guide both Wild Boars onto clover [Q], and ring the Orchard All-Clear Post [E].",
  },

  // LEVEL 4 — SUNSET TIDEPOOLS
  {
    id: 10,
    levelId: 4,
    slot: 1,
    title: "Discover the Safe Tide Route",
    activityType: "Depth Post, Waves & Storm Light",
    timeOfDay: "sunset",
    timeLabel: "Warm Sunset",
    subtitle: "Check the Water Depth Post [E] on Coral Beach to see when waves are safe, wait on dry Middle Sand when high waves come, check the Sea Safety Marker [E], and turn on the Storm Warning Light [E] on the outer sandbar!",
    worldChange: "Bright storm lights blink for boats and coastal safety lamps shine!",
    choiceTip: "Check the Water Depth Post [E] first, cross only during 'Low Tide (Safe)' between waves, check the Sea Safety Marker [E], and turn on the Storm Warning Light [E].",
    location: "Coral Beach & Outer Sandbar",
    lanternIds: ["lantern_10"],
    requiredClues: ["m4_dye_chalk", "m4a_tide_chart"],
    hintText: "Check the Water Depth Post [E], cross Coral Cove on Low Tide via Middle Sand Path, check the Sea Safety Marker [E], and turn on the Storm Warning Light [E].",
  },
  {
    id: 11,
    levelId: 4,
    slot: 2,
    title: "Turtle Rescue Mission",
    activityType: "Peaceful Dark-Beach Rescue",
    timeOfDay: "sunset",
    timeLabel: "Warm Sunset",
    subtitle: "Bright beach lights confuse baby sea turtles! Do a peaceful dark-beach rescue: turn off all 3 bright Beach Lights [E] AND keep your own Lamp [F] OFF near nests so all 3 turtle groups walk safely to the sea!",
    worldChange: "All three baby sea turtle groups swim safely out under quiet starlight!",
    choiceTip: "Turn off all 3 bright Beach Lights [E] across the pier, boardwalk, and dune — and keep your Lamp [F] OFF near the nests!",
    location: "Turtle Terrace & Dark Beach",
    lanternIds: ["lantern_11"],
    requiredClues: ["m4_guard_orders", "m4b_mirror_sketch"],
    hintText: "Turn off all 3 bright Beach Lights [E] and keep your Lamp [F] OFF near nests so all 3 baby turtle groups reach the sea.",
  },
  {
    id: 12,
    levelId: 4,
    slot: 3,
    title: "Race Against the Rising Tide",
    activityType: "Timed Sea Path & Harbor Warning",
    timeOfDay: "sunset",
    timeLabel: "Warm Sunset",
    subtitle: "Cross the East Sea Path [E] before the high wave returns! Then enter Cove Storehouse (west door or Sunset Boardwalk Rope [Q]), open the Hidden Cove Brick Wall [F], pick up the Stolen Boat List, and ring the Harbor Warning Bell [E]!",
    worldChange: "Coast guards stop the stolen boat and the Mountain Cableway to Crystal Frost opens!",
    choiceTip: "Run across the East Sea Path [E] during Low Tide before the timer runs out, then swing from Sunset Boardwalk [Q] or sneak inside Cove Storehouse!",
    location: "East Sea Path & Storehouse",
    lanternIds: ["lantern_12"],
    requiredClues: ["m4c_crab_rhythm", "m4c_indigo_cloth"],
    hintText: "Beat the rising tide across the East Sea Path [E], open the Hidden Cove Brick Wall [F] inside Cove Storehouse, pick up the Stolen Boat List, and ring the Harbor Warning Bell [E].",
  },

  // LEVEL 5 — CRYSTAL FROST RIDGE
  {
    id: 13,
    levelId: 5,
    slot: 1,
    title: "Slippery Mountain Trail",
    activityType: "Slippery Ice, Fire Pots & Sled",
    timeOfDay: "dusk",
    timeLabel: "Frosty Dusk",
    subtitle: "Crystal Pond is smooth slippery ice where your boots glide! Warm up at glowing fire pots, steer clear of cracking middle ice slabs, push the Supply Sled along the firm snow rim, and light the Lodge Lamp [F]!",
    worldChange: "Cozy fires and the Warmth Lodge light keep Frost Ridge travelers warm and safe!",
    choiceTip: "Expect smooth sliding on Crystal Pond ice — steer in gentle steps, avoid cracking slabs, push the Supply Sled along the south rim, and bring your Lamp [F] into Warmth Lodge!",
    location: "Crystal Pond & Warmth Lodge",
    lanternIds: ["lantern_13"],
    requiredClues: ["m5_barracks_plan", "m5a_cocoa_recipe"],
    hintText: "Warm up at fire pots, slide safely across the ice edge without stepping on cracking slabs, push the Supply Sled east, and light the Lodge Lamp [F].",
  },
  {
    id: 14,
    levelId: 5,
    slot: 2,
    title: "Snowball Escape",
    activityType: "Snowball Chutes, Shelters & Cave",
    timeOfDay: "dusk",
    timeLabel: "Frosty Dusk",
    subtitle: "Watch the Snowball Chutes above the trail — they glow bright yellow right before rolling a snowball! Duck inside Stone Shelters as snowballs pass, close the Snow Cliff Gate [E], open the Hot-Water Tap [E], melt Crystal Cave [F], and place the Glow Stone!",
    worldChange: "Travelers stay safe in Stone Shelters and walk through the warm Crystal Cave!",
    choiceTip: "Move between glowing Snowball Chutes and hide inside Stone Shelters! Close the Snow Cliff Gate [E] first, open the Hot-Water Tap [E], melt Crystal Cave [F], and push the Glow Stone.",
    location: "Snow Cliff Gate & Crystal Cave",
    lanternIds: ["lantern_14"],
    requiredClues: ["m5_sunken_seal", "m5b_steam_diagram"],
    hintText: "Duck into Stone Shelters when Snowball Chutes glow, close the Snow Cliff Gate [E], open the Hot-Water Tap [E], melt Crystal Cave [F], and push the Glow Stone.",
  },
  {
    id: 15,
    levelId: 5,
    slot: 3,
    title: "Fix the Sky-Lift Machine",
    activityType: "3-Step Machine Fix, Wind & Lift",
    timeOfDay: "dusk",
    timeLabel: "Frosty Dusk",
    subtitle: "Open Crystal Cave's Warm Cave Secret Wall [F] for the Warmth Pack, shelter past snowballs and cold wind, then fix the Sky-Lift Machine in 3 steps: 1. Melt Ice (Lamp [F]), 2. Fit Gear [E], and 3. Power On [E] to run the Sky Lift Switch!",
    worldChange: "Warm crystal power runs the Sky Lift and opens Sky-Terrace Citadel!",
    choiceTip: "Pick up the Warmth Pack behind Crystal Cave's Warm Cave Secret Wall [F], then finish Steps 1 -> 2 -> 3 on the Sky-Lift Machine before pulling the Sky Lift Switch!",
    location: "Crystal Cave & Windy Ridge",
    lanternIds: ["lantern_15"],
    requiredClues: ["m5c_snowball_lanes", "m5c_lift_token"],
    hintText: "Pick up the Warmth Pack behind the Warm Cave Secret Wall [F], fix the Sky-Lift Machine (1: Melt Ice with [F] -> 2: Fit Gear -> 3: Power On), then pull the Sky Lift Switch [E].",
  },

  // LEVEL 6 — SKY-TERRACE CITADEL
  {
    id: 16,
    levelId: 6,
    slot: 1,
    title: "Mirror of First Light",
    activityType: "Sun Mirrors & Elder Walk",
    timeOfDay: "night",
    timeLabel: "Starlit Citadel",
    subtitle: "Swing over the moat [Q] to reach Plaza Sun Light! Turn both Sun Mirrors [E] so the light beam hits the Sky-Bridge Light Target — lowering the Sky Bridge — then walk back south and guide Elder Tariq safely into the Clinic!",
    worldChange: "Golden sunlight lowers the Sky Bridge and Elder Tariq rests safely inside the Clinic!",
    choiceTip: "Turn the Lower Sun Mirror [E] UP and the Upper Sun Mirror [E] RIGHT so the beam hits the Sky-Bridge Light Target — then walk Elder Tariq across the Sky Bridge!",
    location: "Sun Mirror Plaza, Bridge & Clinic",
    lanternIds: ["lantern_16"],
    requiredClues: ["m6_archive_scroll", "m6a_bell_echo"],
    hintText: "Swing over the moat [Q], aim both Sun Mirrors [E] into the Light Target to lower the Sky Bridge, then walk Elder Tariq into the Clinic.",
  },
  {
    id: 17,
    levelId: 6,
    slot: 2,
    title: "Floating Terrace Route",
    activityType: "Sky Platforms, Power & Water Drain",
    timeOfDay: "night",
    timeLabel: "Starlit Citadel",
    subtitle: "Turn off the Power Switch [E] BEFORE crossing the sparking wire to warn the West Shelter Family [E], then ride the Floating Sky Platforms across the moat to clear the Clogged Water Drain [E], push the Heavy Roof Weight, and ring the East Terrace Alert [E]!",
    worldChange: "Live wires are off, Floating Sky Platforms glide smoothly, and flooded channels drain dry!",
    choiceTip: "Never step in the sparking puddle — turn off the Power Switch [E] first! Then ride the Floating Sky Platforms south to clear the Clogged Water Drain [E] and dry out the channel.",
    location: "Floating Moat & Storm Plaza",
    lanternIds: ["lantern_17"],
    requiredClues: ["m6_citadel_mosaic", "m6b_windmill_order"],
    hintText: "Turn off the Power Switch [E], warn the West Shelter Family [E], ride Floating Sky Platforms south to clear the Clogged Water Drain [E], push the Heavy Roof Weight, and ring the East Terrace Alert [E].",
  },
  {
    id: 18,
    levelId: 6,
    slot: 3,
    title: "Final Festival Challenge",
    activityType: "Summit Mirrors, 3 Lamps & Wheel",
    timeOfDay: "night",
    timeLabel: "Starlit Festival",
    subtitle: "Watch out for storm lightning and strong wind! Shelter behind stone pillars to light all 3 Summit Sky Lamps [E], ring the Summit Bell [E]/[Q], aim both Summit Sun Mirrors [E] into the Light Target, and light the Grand Festival Wheel [E] with your Lamp [F]!",
    worldChange: "Storm clouds clear, lanterns float across all 6 lands, and Open Valley Festival begins!",
    choiceTip: "Light all 3 outer Summit Sky Lamps [E], ring the Summit Bell, aim both Summit Sun Mirrors [E] into the Light Target, then light the Grand Festival Wheel [E] with your Lamp [F]!",
    location: "Citadel Summit Square",
    lanternIds: ["lantern_18"],
    requiredClues: ["m6c_festival_song", "m6c_valley_beacon"],
    hintText: "Light all 3 Summit Sky Lamps [E], ring the Summit Bell, aim both Summit Sun Mirrors [E] into the Light Target, and hold your Lamp [F] at the Grand Festival Wheel [E]!",
  },
];

export const LANTERNS = [
  { id: "lantern_01", number: 1, name: "Chai Stall Lamp", missionId: 1, levelId: 1, place: "Gulzar Chai Stall" },
  { id: "lantern_02", number: 2, name: "Truck-Art Arch Lamp", missionId: 2, levelId: 1, place: "Gulzar Square" },
  { id: "lantern_03", number: 3, name: "Clinic Safety Lamp", missionId: 3, levelId: 1, place: "Riverside Clinic" },
  { id: "lantern_04", number: 4, name: "Kite Chime Lamp", missionId: 4, levelId: 2, place: "Chime Terrace" },
  { id: "lantern_05", number: 5, name: "Lookout Hut Lamp", missionId: 5, levelId: 2, place: "Wind Vane Overlook" },
  { id: "lantern_06", number: 6, name: "Wood Yard Lamp", missionId: 6, levelId: 2, place: "Guarded Wood Yard" },
  { id: "lantern_07", number: 7, name: "Lily Ferry Lamp", missionId: 7, levelId: 3, place: "Canal Ferry Dock" },
  { id: "lantern_08", number: 8, name: "Clean Canal Lamp", missionId: 8, levelId: 3, place: "Lotus Island" },
  { id: "lantern_09", number: 9, name: "Mango Path Lamp", missionId: 9, levelId: 3, place: "Orchard Slope" },
  { id: "lantern_10", number: 10, name: "Coral Cove Storm Lamp", missionId: 10, levelId: 4, place: "Outer Sandbar" },
  { id: "lantern_11", number: 11, name: "Turtle Starlight Lamp", missionId: 11, levelId: 4, place: "Turtle Beach" },
  { id: "lantern_12", number: 12, name: "Cove Watch Lamp", missionId: 12, levelId: 4, place: "Smuggler Cove" },
  { id: "lantern_13", number: 13, name: "Warmth Lodge Lamp", missionId: 13, levelId: 5, place: "Crystal Pond Rim" },
  { id: "lantern_14", number: 14, name: "Crystal Cave Lamp", missionId: 14, levelId: 5, place: "Crystal Cave" },
  { id: "lantern_15", number: 15, name: "Ridge Lift Lamp", missionId: 15, levelId: 5, place: "Windy Ridge" },
  { id: "lantern_16", number: 16, name: "Clinic Shelter Lamp", missionId: 16, levelId: 6, place: "Main Plaza Clinic" },
  { id: "lantern_17", number: 17, name: "Floating Route Lamp", missionId: 17, levelId: 6, place: "Citadel Plaza" },
  { id: "lantern_18", number: 18, name: "Summit Sky Lamp", missionId: 18, levelId: 6, place: "Citadel Summit" },
];

export const OPTIONAL_CHALLENGES = [
  { id: "opt_l1_pigeon", levelId: 1, title: "Feed Yard Pigeons", rewardCoins: 25, description: "Toss a pebble [Q] in Gulzar Square to call the friendly pigeons." },
  { id: "opt_l1_fanoos_chalk", levelId: 1, title: "Ivy Wall Secret", rewardCoins: 30, description: "Shine your Lamp [F] near the Old Ivy wall to find hidden coins." },
  { id: "opt_l2_high_kite", levelId: 2, title: "High Cliff Kite", rewardCoins: 35, description: "Swing via the Gold Rope Ring [Q] on Kite Hills to reach the high cliff kite." },
  { id: "opt_l2_shortcut", levelId: 2, title: "Vine Shortcut Gate", rewardCoins: 25, description: "Open the bamboo shortcut gate back to the west slope." },
  { id: "opt_l3_otter_race", levelId: 3, title: "Otter Dock Bell", rewardCoins: 35, description: "Ring the river bell near the playful otters' log dock." },
  { id: "opt_l3_lotus_shrine", levelId: 3, title: "Quiet Lotus Corner", rewardCoins: 40, description: "Open the side lotus pads with your Lamp [F] (or swim!) to visit the quiet water corner." },
  { id: "opt_l4_tide_pearl", levelId: 4, title: "Low-Wave Reef Pearl", rewardCoins: 40, description: "Swim or dash to the outer sandbar while the sunset waves are low." },
  { id: "opt_l4_sundial", levelId: 4, title: "Beach Sun Stone Secret", rewardCoins: 35, description: "Shine your Lamp [F] on the carved beach sun stone." },
  { id: "opt_l5_snowman", levelId: 5, title: "Cozy Lodge Snowman", rewardCoins: 40, description: "Press [E] by the cheerful snowman next to Warmth Lodge." },
  { id: "opt_l5_ice_spark", levelId: 5, title: "Outer Ice Spark", rewardCoins: 45, description: "Pick up the outer pond spark safely without stepping on cracking ice." },
  { id: "opt_l6_star_pool", levelId: 6, title: "Star Mirror Pool", rewardCoins: 50, description: "Hold your Lamp [F] beside the Mirror Pool to see the Valley stars." },
  { id: "opt_l6_sky_bell", levelId: 6, title: "Outer Tower Sky Bell", rewardCoins: 50, description: "Swing out to the East Sky Tower and ring the old celebration bell." },
];

export const UPGRADES = [
  {
    id: "nimble_dash",
    name: "Quick Dash",
    unlockedByMission: 3,
    description: "Lets you dash again faster with [C] across open paths and swim strokes.",
  },
  {
    id: "wide_fanoos",
    name: "Bright Lamp",
    unlockedByMission: 6,
    description: "Wider warm Lamp [F] light plus Swimming skill unlocked for Lotus Canal and beyond.",
  },
  {
    id: "quiet_sandals",
    name: "Mountain Grip Boots",
    unlockedByMission: 12,
    description: "Steadier steps against fast river water, pond ice, and strong wind.",
  },
];

export const CLUES = [
  // L1
  { id: "m1_square_footprints", mission: 1, title: "Tea & Sugar Box", location: "Gulzar Sidewalk", requiresFanoos: false, summary: "Rickshaws and carts keep Market Road busy! Push the Tea & Sugar Box east onto its yellow mark beside Gulzar Chai Stall." },
  { id: "m1_house_door_note", mission: 1, title: "Bakery & Shop Baskets", location: "Amina's Bakery", requiresFanoos: false, summary: "Pick up the Bread Basket outside Amina's Bakery for Gulzar Chai Stall [E], and take the Herbal Tea Basket from North Square Alley to Bano's Market Shop [E]!" },
  { id: "m1b_pinwheel_note", mission: 2, title: "Missing Paint Patterns", location: "Gulzar Square", requiresFanoos: false, summary: "One Lotus Paint Pattern dropped outside Woodworker's Shop north, and the Peacock Paint Pattern is guarded inside Olive Grove east!" },
  { id: "m1b_kite_ribbon", mission: 2, title: "Olive Grove Bushes", location: "East Olive Grove", requiresFanoos: false, summary: "Hide in bushes [Shift] and toss pebbles [Q] to slip past Painter Zayd before painting the Truck-Art Village Arch [E]." },
  { id: "m1c_tea_order", mission: 3, title: "Clinic Medicine Box", location: "Riverside Clinic", requiresFanoos: false, summary: "The Clinic Medicine Box is waiting outside Amina's Bakery & Health Post on the west square." },
  { id: "m1c_trail_sign", mission: 3, title: "Quiet Alley Shortcut", location: "Prayer Hall Alley", requiresFanoos: false, summary: "Morning traffic packed Market Road! Ride the Teal Village Bike [E] through traffic OR slip north through Prayer Hall Alley." },

  // L2
  { id: "m2_tariq_testimony", mission: 4, title: "Fly Your Yellow Kite", location: "Hill Trail Start", requiresFanoos: false, summary: "Step onto the Kite Pad [E] to fly your Yellow Kite, press [Q] to pull the string steady, and guide it through 3 Breeze Rings." },
  { id: "m2a_tortoise_clover", mission: 4, title: "Chime Terrace Post", location: "Chime Terrace", requiresFanoos: false, summary: "Once your kite clears all 3 Breeze Rings, ring the Terrace Kite Chime Post [E] overlooking Whispering Kite Hills!" },
  { id: "m2_haveli_mural", mission: 5, title: "Watch the Wind Vanes", location: "Lookout Trail", requiresFanoos: true, summary: "Found with Lamp [F]: Spinning Wind Vanes flash right before hill winds change direction — use that warning to line up your Red Kite!" },
  { id: "m2b_chime_carving", mission: 5, title: "Smoke & Safe Flag", location: "Lookout Hut", requiresFanoos: false, summary: "Warn both hikers [E] uphill out of the south smoke, then raise the Safe Flag at Lookout Safe Post [E]!" },
  { id: "m2c_greenhouse_keynote", mission: 6, title: "Side Yard Latch & Songbirds", location: "Wood Yard South", requiresFanoos: false, summary: "Tree cutters locked songbirds inside the yard! Show this note to Yard Hauler Tariq or pull the Side Yard Latch east [E]." },
  { id: "m2c_jasmine_trail", mission: 6, title: "Fake Wood Book", location: "Inside Yard", requiresFanoos: true, summary: "Shine your Lamp [F] on the Hidden Wood Wall inside the yard to take the Fake Wood Book to Ranger Salma." },

  // L3
  { id: "m3_dock_manifest", mission: 7, title: "Giant Lily Pads", location: "West Canal Bank", requiresFanoos: false, summary: "Swimming is ready! Step onto moving Giant Lily Pads (or swim [C]) across the canal water to tie the Ferry Rope [E] first." },
  { id: "m3_barge_mark", mission: 7, title: "Both Bridge Winches", location: "Island Ferry Dock", requiresFanoos: true, summary: "After tying the Ferry Rope, pull both Bridge Winches [E] to lock the North Bridge!" },
  { id: "m3b_lotus_journal", mission: 8, title: "West Canal Water Gate", location: "West Pond Bank", requiresFanoos: false, summary: "Turn the West Canal Water Gate [E] first to calm the water, then shine your Lamp [F] on the 3 Night-Lotus buds!" },
  { id: "m3b_island_sign", mission: 8, title: "Dirty Pipe & Clean Gate", location: "Lotus Island", requiresFanoos: false, summary: "Pick up the Purple Water Sample south, show it to Kamran, shut the Dirty Pipe Valve [E], then open the Clean Water Gate [E]!" },
  { id: "m3c_mango_grove", mission: 9, title: "East Canal Water Gate", location: "Upper Orchard", requiresFanoos: false, summary: "Open the East Canal Water Gate [E] on Lotus Island before riding the Giant Lily Pad into Mango Orchard!" },
  { id: "m3c_otter_dock", mission: 9, title: "Clover Pebble Trick", location: "East Clover", requiresFanoos: false, summary: "Never throw pebbles at boars — toss [Q] gently onto the green clover beside them, then ring the Orchard All-Clear Post [E]." },

  // L4
  { id: "m4_dye_chalk", mission: 10, title: "Check the Water Depth", location: "Coral Cove Edge", requiresFanoos: false, summary: "Check the Water Depth Post [E] and watch the white waves — pause on dry Middle Sand at High Tide!" },
  { id: "m4a_tide_chart", mission: 10, title: "Marker & Storm Light", location: "Outer Sandbar", requiresFanoos: false, summary: "Check the Sea Safety Marker [E] on Middle Sand, then turn on the Storm Warning Light [E] at Low Tide!" },
  { id: "m4_guard_orders", mission: 11, title: "Bright Beach Lights", location: "Turtle Terrace West", requiresFanoos: false, summary: "Three bright lights are pulling baby sea turtles inland! Turn off all 3 bright Beach Lights [E]." },
  { id: "m4b_mirror_sketch", mission: 11, title: "Keep Lamp Off", location: "Turtle Beach", requiresFanoos: false, summary: "Keep your Lamp [F] OFF near turtle nests — baby turtles follow the dark sea glow!" },
  { id: "m4c_crab_rhythm", mission: 12, title: "Sea Path & Rope Swing", location: "Boardwalk Top", requiresFanoos: false, summary: "Cross the East Sea Path [E] at Low Tide, then enter Cove Storehouse via the West Door or Sunset Boardwalk Rope [Q]!" },
  { id: "m4c_indigo_cloth", mission: 12, title: "Hidden Brick Wall", location: "Cove Storehouse", requiresFanoos: true, summary: "Shine your Lamp [F] on the Hidden Cove Brick Wall to get the Stolen Boat List, then ring the Harbor Warning Bell [E]." },

  // L5
  { id: "m5_barracks_plan", mission: 13, title: "Slippery Pond Ice", location: "Frost Trail", requiresFanoos: false, summary: "Outer pond ice is smooth and slippery! Steer calmly off cracking middle ice, warm up at fire pots, and push the Supply Sled east." },
  { id: "m5a_cocoa_recipe", mission: 13, title: "Warmth Lodge Lamp", location: "Warmth Lodge", requiresFanoos: false, summary: "Bring your Lamp [F] inside Warmth Lodge to light the big Lodge Lamp." },
  { id: "m5_sunken_seal", mission: 14, title: "Snowball Chutes & Shelters", location: "Crystal Cave Door", requiresFanoos: true, summary: "Snowball Chutes glow bright yellow before rolling! Duck inside Stone Shelters, close the Snow Cliff Gate [E], and open Crystal Cave [F]." },
  { id: "m5b_steam_diagram", mission: 14, title: "Hot-Water Pipe", location: "Hot-Spring Camp", requiresFanoos: false, summary: "Turn the Hot-Water Tap [E] to soften Crystal Cave's frozen door for your Lamp [F]." },
  { id: "m5c_snowball_lanes", mission: 15, title: "Shelters & Wind Rocks", location: "Windy Ridge", requiresFanoos: false, summary: "Duck into the Ridge Stone Shelter past rolling snowballs and hide behind rocks when cold wind blows!" },
  { id: "m5c_lift_token", mission: 15, title: "Warmth Pack Room", location: "East Crystal Cave", requiresFanoos: false, summary: "Open Crystal Cave's Warm Cave Secret Wall [F] for the Warmth Pack, fix the Sky-Lift Machine, and pull the Sky Lift Switch [E]." },

  // L6
  { id: "m6_archive_scroll", mission: 16, title: "Bouncing Sun Beam", location: "Sky-Lift Alley", requiresFanoos: false, summary: "Turn both Sun Mirrors [E] so the sun beam bounces into the Sky-Bridge Light Target — lowering the Sky Bridge!" },
  { id: "m6a_bell_echo", mission: 16, title: "Walk Elder to Clinic", location: "North Bridge", requiresFanoos: false, summary: "Once the Sky Bridge lowers, walk back south for Elder Tariq and guide him into the Clinic." },
  { id: "m6_citadel_mosaic", mission: 17, title: "Cut Power Before Puddle", location: "West Plaza Edge", requiresFanoos: false, summary: "DANGER: Turn off the Power Switch [E] north of West Bridge BEFORE crossing the sparking wire puddle to warn the West Shelter Family!" },
  { id: "m6b_windmill_order", mission: 17, title: "Floating Platforms & Drain", location: "South Terrace", requiresFanoos: true, summary: "Ride the Floating Sky Platforms over the moat to clear the Clogged Water Drain [E], push the Heavy Roof Weight, and ring the East Terrace Alert [E]!" },
  { id: "m6c_festival_song", mission: 18, title: "3 Sky Lamps & Mirrors", location: "Summit Steps", requiresFanoos: false, summary: "Shelter behind pillars from lightning and wind! Light all 3 Summit Sky Lamps [E], ring the Summit Bell, and aim both Summit Sun Mirrors [E]!" },
  { id: "m6c_valley_beacon", mission: 18, title: "Light the Festival Wheel", location: "Citadel Summit", requiresFanoos: false, summary: "Hold your Lamp [F] at the Grand Festival Wheel [E] once the Summit Light Target glows to clear the storm!" },
];

export const LIVING_EVIDENCE_LINKS = MISSIONS.map((m) => ({
  id: `link_m${m.id}`,
  missionId: m.id,
  title: `Mission ${m.id} Plan: ${m.title}`,
  clueIds: m.requiredClues,
  insight: m.hintText,
}));

export const DIALOGUES = {
  m1_intro: [
    { speaker: "Miko", mood: "worried", text: "Whoa, look how busy Gulzar Bazaar is this morning! Auto-rickshaws and carts are everywhere!" },
    { speaker: "Nurse Amina", mood: "warm", text: "Good morning! Could you pick up the Bread Basket outside, push the Tea & Sugar Box to the Chai Stall, take the Herbal Tea Basket to Bano's Shop, and ring the Square Market Bell?" },
    { speaker: "Burka Avenger", mood: "determined", text: "Right away, Nurse Amina! We'll watch the road traffic and get both shops ready for everyone!" },
    { speaker: "Miko", mood: "excited", text: "Yay, fresh bread, morning tea, and bazaar bells—let's go!" },
  ],
  m2_start: [
    { speaker: "Artist Hamza", mood: "sad", text: "Oh no... mischief-makers scattered two paint patterns for Gulzar's Truck-Art Arch—one by Woodworker's Shop and one inside Olive Grove!" },
    { speaker: "Burka Avenger", mood: "confident", text: "Don't worry, Hamza. We'll slip quietly past Painter Zayd in Olive Grove, get both paint patterns, and turn every Arch tile bright again!" },
    { speaker: "Miko", mood: "excited", text: "And we can use bushes [Shift] and pebbles [Q] to turn him around!" },
  ],
  m3_start: [
    { speaker: "Nurse Amina", mood: "worried", text: "Morning traffic packed the main road with rickshaws and carts—Medic Tariq urgently needs the Clinic Medicine Box!" },
    { speaker: "Burka Avenger", mood: "confident", text: "We'll ride the Teal Village Bike outside, talk to Road Guard Asim, and take Market Road or the quiet north Prayer Hall Alley!" },
    { speaker: "Miko", mood: "laughing", text: "Haha, ring the bike bell [Space] as we ride! Let's go!" },
  ],
  m4_start: [
    { speaker: "Kite Master", mood: "happy", text: "Welcome to Whispering Kite Hills! Untangle the 3 stuck kites along the trail, then fly your Yellow Kite [E] into the mountain wind!" },
    { speaker: "Burka Avenger", mood: "determined", text: "Got it! We'll pull the string [Q], guide the kite through all three Breeze Rings, and ring the Terrace Kite Chime Post!" },
    { speaker: "Miko", mood: "excited", text: "Ooh, I love flying kites! Watch it soar!" },
  ],
  m5_start: [
    { speaker: "Ranger Salma", mood: "worried", text: "Mountain winds keep changing direction—and fire smoke is blowing toward two hikers on the south ridge!" },
    { speaker: "Burka Avenger", mood: "determined", text: "We'll watch the spinning Wind Vanes before gusts turn, steer our Red Kite through all three ridge rings, and guide both hikers to safety!" },
  ],
  m6_start: [
    { speaker: "Ranger Salma", mood: "angry", text: "Tree cutters fenced off the Wood Yard, caged wild songbirds, and hid a Fake Wood Book inside!" },
    { speaker: "Burka Avenger", mood: "confident", text: "We'll win the Kite Race through the yard gates, open the Side Yard Latch [E], free the songbirds, and shine our Lamp [F] on their hidden wall!" },
  ],
  m7_start: [
    { speaker: "Boatman Farhan", mood: "fear", text: "Strong canal water snapped our Ferry Rope and shook the North Bridge!" },
    { speaker: "Burka Avenger", mood: "excited", text: "Swimming is ready—and look at those Giant Lily Pads floating across the water! Let's seal both banks, tie the Ferry Rope, and pull both winches!" },
    { speaker: "Miko", mood: "surprised", text: "Whoa, floating giant lily pads AND swimming [C]! Let's cross!" },
  ],
  m8_start: [
    { speaker: "Burka Avenger", mood: "angry", text: "Factory workers piped purple dye straight into Lotus Pond! We need to calm West Canal, rescue the ducklings, and clean this pond!" },
    { speaker: "Miko", mood: "sad", text: "The water looks so purple... How do we calm the canal?" },
    { speaker: "Burka Avenger", mood: "warm", text: "Turn the West Canal Water Gate [E], open the Night-Lotus buds [F], grab a water sample, shut the Dirty Pipe Valve, and open the Clean Water Gate!" },
  ],
  m9_start: [
    { speaker: "Auntie Bano", mood: "worried", text: "The East Canal is rushing and two startled wild boars ran onto the mango path!" },
    { speaker: "Burka Avenger", mood: "warm", text: "First let's open the East Canal Water Gate [E], ride the Giant Lily Pad east, water all 3 mango channels, and toss pebbles [Q] onto the clover to guide both boars!" },
  ],
  m10_start: [
    { speaker: "Tide Watcher", mood: "fear", text: "Big storm waves are rolling over Coral Cove, and our far warning light went dark!" },
    { speaker: "Burka Avenger", mood: "determined", text: "We'll check the Water Depth Post [E] first, cross between waves onto dry Middle Sand, check the Sea Safety Marker, and turn on the Storm Warning Light!" },
  ],
  m11_start: [
    { speaker: "Miko", mood: "sad", text: "Oh no... Look at the baby sea turtles walking away from the sea toward those bright beach lights!" },
    { speaker: "Burka Avenger", mood: "determined", text: "Time for a peaceful dark-beach rescue: turn off all three bright Beach Lights [E] and keep our Lamp [F] OFF near nests so every turtle reaches the waves!" },
  ],
  m12_start: [
    { speaker: "Coast Helper Rashid", mood: "worried", text: "The East Sea Path floods fast—and night thieves hid a Stolen Boat List behind a hidden brick wall in Cove Storehouse!" },
    { speaker: "Burka Avenger", mood: "confident", text: "We'll beat the wave across the East Sea Path [E], slip inside via the west door or Sunset Boardwalk Rope [Q], and ring the Harbor Warning Bell!" },
  ],
  m13_start: [
    { speaker: "Ranger Nadim", mood: "worried", text: "Freezing wind chills fast, the pond ice is super slippery, and warm springs cracked the middle ice!" },
    { speaker: "Burka Avenger", mood: "determined", text: "Warm up at fire pots, slide safely along the outer ice edge, push the Supply Sled east, and light Warmth Lodge [F]!" },
  ],
  m14_start: [
    { speaker: "Ranger Nadim", mood: "fear", text: "Look up at the Snowball Chutes! Huge snowballs roll down whenever those chutes start glowing yellow!" },
    { speaker: "Burka Avenger", mood: "determined", text: "We'll duck into the Stone Shelters when chutes glow, close the Snow Cliff Gate [E], open the Hot-Water Tap, and melt Crystal Cave [F]!" },
  ],
  m15_start: [
    { speaker: "Miko", mood: "worried", text: "Brrr... Slippery ice, rolling snowballs, AND strong ridge wind! Where is the Warmth Pack?" },
    { speaker: "Burka Avenger", mood: "confident", text: "Behind Crystal Cave's Warm Cave Secret Wall [F]! Grab it, shelter past snowballs and wind, fix the Sky-Lift Machine, and pull the Sky Lift Switch!" },
  ],
  m16_start: [
    { speaker: "Elder Tariq", mood: "fear", text: "The storm raised the Sky Bridge and I can't swim or swing across the moat!" },
    { speaker: "Burka Avenger", mood: "warm", text: "Wait right here in shelter, Elder Tariq. I'll swing over [Q], turn the Sun Mirrors to hit the Sky-Bridge Light Target, and walk you to the Clinic!" },
  ],
  m17_start: [
    { speaker: "Citadel Keeper", mood: "worried", text: "A live storm wire fell into a puddle by West Shelter, a drain is flooding the south terrace, and storm canopies are shaking!" },
    { speaker: "Burka Avenger", mood: "determined", text: "Turn off the Power Switch [E] first before crossing the wet puddle! Then we'll ride Floating Sky Platforms over the moat to clear the Clogged Water Drain!" },
  ],
  m18_start: [
    { speaker: "Citadel Keeper", mood: "fear", text: "Storm lightning and strong winds hit the summit—and the Summit Sun Mirrors and Sky Lamps are still dark!" },
    { speaker: "Burka Avenger", mood: "confident", text: "Every land is counting on us. We'll light all three Sky Lamps, ring the Summit Bell, aim the Sun Mirrors, and light the Grand Festival Wheel!" },
    { speaker: "Miko", mood: "excited", text: "Let's light up the whole valley together, Burka Avenger!" },
  ],
  aqueduct_restored: [
    { speaker: "Nurse Amina", mood: "happy", text: "Warm bread, fresh herbal tea, and the morning bazaar bell—Gulzar Village feels bright and welcoming! Thank you!" },
    { speaker: "Miko", mood: "laughing", text: "Haha, even the yard goat wants a cup of chai now!" },
  ],
  mill_powered: [
    { speaker: "Artist Hamza", mood: "excited", text: "Look at the Truck-Art Arch—every turquoise, rose, and gold tile shines across Gulzar Square!" },
    { speaker: "Burka Avenger", mood: "warm", text: "Our village art belongs in everyone's sight." },
  ],
  bicycle_ride: [
    { speaker: "Miko", mood: "excited", text: "Pedal smooth! Pick up the Clinic Medicine Box outside Amina's Bakery and watch those busy rickshaws!" },
  ],
  beacons_lit: [
    { speaker: "Medic Tariq", mood: "relieved", text: "What a relief! The patient has the medicine and is resting safely now—thank you!" },
    { speaker: "Miko", mood: "happy", text: "Woohoo! Road lamps are glowing and Whispering Kite Hills is open!" },
  ],
  chimes_solved: [
    { speaker: "Ranger Salma", mood: "relieved", text: "You watched every Wind Vane shift, flew every ridge ring, and brought both hikers safely to clean air!" },
  ],
  greenhouse_healed: [
    { speaker: "Ranger Salma", mood: "excited", text: "You won the Kite Race, freed the songbirds, and got the Fake Wood Book! Lotus Canal swimming is unlocked!" },
    { speaker: "Burka Avenger", mood: "confident", text: "Let's head to Lotus Canal!" },
  ],
  sluices_balanced: [
    { speaker: "Boatman Farhan", mood: "happy", text: "What a ride on those Giant Lily Pads! The Ferry Rope is tied safe and both winches locked the North Bridge!" },
  ],
  lotus_bloomed: [
    { speaker: "Miko", mood: "surprised", text: "Opening the Clean Water Gate made Lotus Pond sparkle bright blue again!" },
  ],
  mangoes_halted: [
    { speaker: "Auntie Bano", mood: "laughing", text: "Haha, the mango trees are watered and both boars are happily eating clover—Sunset Pier is open!" },
  ],
  tide_channels_open: [
    { speaker: "Tide Watcher", mood: "relieved", text: "Great wave timing! That blinking storm light will keep every fishing boat safe!" },
  ],
  mirrors_aligned: [
    { speaker: "Miko", mood: "warm", text: "Aww, look at all three baby sea turtle groups swimming safely into the dark waves!" },
  ],
  hearths_kindled: [
    { speaker: "Ranger Nadim", mood: "happy", text: "Amazing balance on that slippery ice! The Supply Sled arrived safely and Warmth Lodge is glowing!" },
  ],
  frost_melted: [
    { speaker: "Ranger Nadim", mood: "relieved", text: "Smart hiding inside those Stone Shelters—warm steam melted Crystal Cave wide open!" },
  ],
  windmills_powered: [
    { speaker: "Citadel Keeper", mood: "excited", text: "Power is safe, Floating Sky Platforms carried you right over, and the Water Drain is clear! Up to the Summit!" },
  ],
  festival_finale: [
    { speaker: "Burka Avenger", mood: "warm", text: "Summit mirrors shine, the storm has cleared, and all Valley Sky Lamps glow over every land!" },
    { speaker: "Miko", mood: "laughing", text: "Haha, lanterns everywhere! Open Valley Festival is open across the whole valley!" },
  ],
  goat_distracted: [
    { speaker: "Miko", mood: "laughing", text: "Haha, nice toss! A gentle pebble [Q] near the grass guides animals safely!" },
  ],
  pebble_hit_animal: [
    { speaker: "Burka Avenger", mood: "worried", text: "Careful! Don't throw pebbles straight at an animal—toss onto the grass or clover nearby instead!" },
  ],
  water_splash_panic: [
    { speaker: "Burka Avenger", mood: "fear", text: "Whoa—too deep here! Good thing I grabbed the bank—let's use bridges until Level 3!" },
  ],
  swim_unlocked: [
    { speaker: "Burka Avenger", mood: "confident", text: "Swimming is ready! I can cross rivers and reach secret water coves now—press [C] for a quick swim stroke!" },
  ],
  tree_bonus_drop: [
    { speaker: "Miko", mood: "surprised", text: "Haha, bumping that tree shook down a surprise treat!" },
  ],
  tortoise_woken: [
    { speaker: "Miko", mood: "laughing", text: "Smooth move! They walked right over to the clover!" },
  ],
  crab_parade_lured: [
    { speaker: "Miko", mood: "happy", text: "Look at them hurry straight toward the pebble—easy and fun!" },
  ],
  first_pebble: [
    { speaker: "Miko", mood: "happy", text: "Clink! Toss pebbles [Q] to turn guards, guide animals, or ring far bells!" },
  ],
  first_swing: [
    { speaker: "Miko", mood: "excited", text: "Wheee! Swinging on that Gold Rope Ring [Q] was so fast!" },
  ],
  first_chest: [
    { speaker: "Miko", mood: "excited", text: "Ooh, bonus gold coins! Sharp eyes!" },
  ],
  secret_room_revealed: [
    { speaker: "Miko", mood: "surprised", text: "Whoa! Your Lamp [F] found a secret door right in the wall!" },
  ],
  lantern_recovered: [
    { speaker: "Burka Avenger", mood: "warm", text: "Another Valley Lamp is glowing. Every road grows safer step by step." },
  ],
  gate_opened: [
    { speaker: "Burka Avenger", mood: "determined", text: "The path ahead is open! Press [M] anytime to look at the Valley Map." },
  ],
};

export const CONVERSATIONS = DIALOGUES;

export const CHARACTER_INTRO = {
  heroine: {
    name: "Burka Avenger",
    role: "Protector of Gulzar Valley",
    signatureLine: "Stay alert, help others, and do what is right!",
    bio: "Brave, kind, and quick on her feet. Wearing her Pakistani hero outfit with a flowing cape, open hood, and long dark-brown hair, Burka Avenger protects people and animals across floods, fires, storms, and snow.",
  },
  miko: {
    name: "Miko",
    role: "Little Kid Helper (Optional)",
    signatureLine: "I'm ready! Where are we going next?",
    bio: "A small, cheerful, curious child in an orange jacket and blue pants. Play With Miko for fun reactions, warnings, and hints—or pick Solo Mode anytime to explore quietly on your own.",
  },
  dialogue: [
    { speaker: "Miko", mood: "excited", line: "I'm ready! Where are we going to help next?" },
    { speaker: "Burka Avenger", mood: "confident", line: "All six lands of Gulzar Valley need us—let's go!" },
  ],
};

export const ACHIEVEMENTS = [
  { id: "first_clue", title: "Sharp Eyes", description: "Find and read your first clue in any mission.", sector: "Any Level", rewardText: `${ACHIEVEMENT_HEALTH_REWARDS.first_clue.badgeLabel} · +1 Rescue Key` },
  { id: "first_lantern", title: "First Lamp Lit", description: "Light your first Valley Safety Lamp.", sector: "Level 1 · Gulzar Village", rewardText: `${ACHIEVEMENT_HEALTH_REWARDS.first_lantern.badgeLabel} · +1 Rescue Key` },
  { id: "rescue_line_leap", title: "Rope Swing", description: "Swing across a gap, wall, or water on a Gold Rope Ring [Q].", sector: "Any Level", rewardText: `${ACHIEVEMENT_HEALTH_REWARDS.rescue_line_leap.badgeLabel} · +1 Rescue Key` },
  { id: "fanoos_seeker", title: "Light in the Dark", description: "Use your Lamp [F] to open a secret wall, bloom a lotus, or melt ice.", sector: "Any Level", rewardText: ACHIEVEMENT_HEALTH_REWARDS.fanoos_seeker.badgeLabel },
  { id: "merchant_rescued", title: "Land Helper", description: "Finish all 3 missions in any land.", sector: "Level 1–6", rewardText: `${ACHIEVEMENT_HEALTH_REWARDS.merchant_rescued.badgeLabel} · +1 Rescue Key` },
  { id: "shadow_walker", title: "No Hearts Lost", description: "Finish any mission without losing a single heart.", sector: "Any Mission", rewardText: `${ACHIEVEMENT_HEALTH_REWARDS.shadow_walker.badgeLabel} · +1 Rescue Key` },
  { id: "fragment_collector", title: "Spark Finder", description: "Pick up 8 or more glowing Valley Sparks across the 6 lands.", sector: "All 6 Levels", rewardText: ACHIEVEMENT_HEALTH_REWARDS.fragment_collector.badgeLabel },
  { id: "coin_hunter", title: "Coin Collector", description: "Collect 150 or more gold coins across Gulzar Valley.", sector: "All 6 Levels", rewardText: ACHIEVEMENT_HEALTH_REWARDS.coin_hunter.badgeLabel },
  { id: "secret_finder", title: "Secret Finder", description: "Find 3 hidden rooms or side tasks.", sector: "All 6 Levels", rewardText: `${ACHIEVEMENT_HEALTH_REWARDS.secret_finder.badgeLabel} · +1 Rescue Key` },
  { id: "all_lanterns_restored", title: "Valley Hero", description: "Finish Mission 18 at Sky-Terrace Citadel and open Open Valley Festival.", sector: "Level 6 Finale", rewardText: ACHIEVEMENT_HEALTH_REWARDS.all_lanterns_restored.badgeLabel },
];

export function getLevelById(id) {
  return LEVELS.find((l) => l.id === Number(id)) || LEVELS[0];
}

export function getMissionById(id) {
  return MISSIONS.find((m) => m.id === Number(id)) || MISSIONS[0];
}

export function getMissionsForLevel(levelId) {
  return MISSIONS.filter((m) => m.levelId === Number(levelId));
}

export function getOptionalChallengesForLevel(levelId) {
  return OPTIONAL_CHALLENGES.filter((c) => c.levelId === Number(levelId));
}

export function getClueById(id) {
  return CLUES.find((c) => c.id === id) || null;
}

export function getLanternById(id) {
  return LANTERNS.find((l) => l.id === id) || null;
}
