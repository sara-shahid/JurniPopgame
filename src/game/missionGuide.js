// Step-by-step mission guidance, obstacle skip definitions, and Rescue Key reward rules
// Uses simple everyday English and keeps Burka Avenger's story clear across all 18 missions.

export const RESCUE_KEY_ACHIEVEMENTS = Object.freeze({
  first_clue: {
    keys: 1,
    title: "Sharp Eyes",
    label: "+1 Rescue Key (First Clue Saved)",
  },
  first_lantern: {
    keys: 1,
    title: "Lamp Light",
    label: "+1 Rescue Key (First Valley Lamp Lit)",
  },
  rescue_line_leap: {
    keys: 1,
    title: "Rope Swinger",
    label: "+1 Rescue Key (First Rope Swing)",
  },
  secret_finder: {
    keys: 1,
    title: "Hidden Path Finder",
    label: "+1 Rescue Key (3 Hidden Walls Opened)",
  },
  merchant_rescued: {
    keys: 1,
    title: "Village Helper",
    label: "+1 Rescue Key (All 3 Land Missions Done)",
  },
  shadow_walker: {
    keys: 1,
    title: "Careful Hero",
    label: "+1 Rescue Key (Finish a Mission Hurt-Free)",
  },
});

export const RESCUE_KEY_MILESTONES = Object.freeze({
  3: { keys: 1, label: "Gulzar Village Cleared (+1 Rescue Key)" },
  6: { keys: 1, label: "Whispering Kite Hills Cleared (+1 Rescue Key)" },
  9: { keys: 1, label: "Lotus Canal Cleared (+1 Rescue Key)" },
  12: { keys: 1, label: "Sunset Tidepools Cleared (+1 Rescue Key)" },
  15: { keys: 1, label: "Crystal Frost Ridge Cleared (+1 Rescue Key)" },
});

export function getRescueKeyRewardForAchievement(achId) {
  return RESCUE_KEY_ACHIEVEMENTS[achId] || null;
}

export function getRescueKeyRewardForMission(missionId) {
  return RESCUE_KEY_MILESTONES[Number(missionId)] || null;
}

const MISSION_RESET_MAP = {
  1: {
    objectiveIds: ["l1_chai_stall", "l1_bano_counter", "l1_market_bell", "push:l1_spice_crate"],
    itemIds: ["m1_chai_parcel", "m1_herb_basket"],
    secretIds: [],
    doorIds: [],
  },
  2: {
    objectiveIds: ["l1_art_sketch_1", "l1_art_sketch_2", "l1_truck_art_arch", "guard:l1_poacher_1"],
    itemIds: [],
    secretIds: [],
    doorIds: [],
  },
  3: {
    objectiveIds: ["l1_clinic_dropoff", "guard:l1_road_guard"],
    itemIds: ["m3_insulin_pack"],
    secretIds: [],
    doorIds: [],
  },
  4: {
    objectiveIds: [
      "l2_m4_tangled_1",
      "l2_m4_tangled_2",
      "l2_m4_tangled_3",
      "kitering:l2_m4_ring_1",
      "kitering:l2_m4_ring_2",
      "kitering:l2_m4_ring_3",
      "l2_kite_post_m4",
    ],
    itemIds: [],
    secretIds: [],
    doorIds: [],
  },
  5: {
    objectiveIds: [
      "l2_m5_windmill_1",
      "l2_m5_windmill_2",
      "l2_m5_windmill_3",
      "kitering:l2_m5_ring_1",
      "kitering:l2_m5_ring_2",
      "kitering:l2_m5_ring_3",
      "l2_hiker_west",
      "l2_hiker_east",
      "l2_upwind_rally",
    ],
    itemIds: [],
    secretIds: [],
    doorIds: [],
  },
  6: {
    objectiveIds: [
      "kitering:l2_m6_ring_1",
      "kitering:l2_m6_ring_2",
      "kitering:l2_m6_ring_3",
      "l2_yard_latch",
      "l2_yard_birds",
      "l2_witness_post",
      "guard:l2_logger_guard_ext",
    ],
    itemIds: ["m6_logging_ledger"],
    secretIds: ["l2_vine_wall"],
    doorIds: ["l2_greenhouse_door"],
  },
  7: {
    objectiveIds: [
      "l3_canal_repair_1",
      "l3_canal_repair_2",
      "l3_stranded_ferry",
      "guard:l3_dock_guard",
      "lever:l3_sluice_lever",
      "lever:l3_sluice_lever_east",
    ],
    itemIds: [],
    secretIds: [],
    doorIds: [],
  },
  8: {
    objectiveIds: [
      "l3_canal_gate_w",
      "duck:l3_duck_1",
      "duck:l3_duck_2",
      "duck:l3_duck_3",
      "l3_dye_cutoff",
      "l3_canal_gate_e",
      "guard:l3_dumper_1",
      "lotus:l3_lotus_1",
      "lotus:l3_lotus_2",
      "lotus:l3_lotus_3",
      "trap:l3_lagoon_trap_1",
      "trap:l3_lagoon_trap_2",
    ],
    itemIds: ["m8_dye_sample"],
    secretIds: [],
    doorIds: [],
  },
  9: {
    objectiveIds: [
      "l3_canal_gate_m9",
      "l3_irrig_1",
      "l3_irrig_2",
      "l3_irrig_3",
      "l3_orchard_clear",
      "boar:l3_boar_north",
      "boar:l3_boar_south",
    ],
    itemIds: [],
    secretIds: [],
    doorIds: [],
  },
  10: {
    objectiveIds: ["l4_tide_gauge", "l4_reef_buoy", "l4_reef_seagate"],
    itemIds: [],
    secretIds: [],
    doorIds: [],
  },
  11: {
    objectiveIds: ["l4_cut_light_1", "l4_cut_light_2", "l4_cut_light_3", "hatchlings:m11"],
    itemIds: [],
    secretIds: [],
    doorIds: [],
  },
  12: {
    objectiveIds: ["l4_tide_race_post", "l4_breeze_shutter", "guard:l4_smuggler_2", "grapple:l4_cove_rope"],
    itemIds: ["m12_smuggler_manifest"],
    secretIds: ["l4_indigo_mural"],
    doorIds: [],
  },
  13: {
    objectiveIds: ["l5_hearth_1", "push:l5_ice_hearth_block", "guard:l5_ice_guard"],
    itemIds: [],
    secretIds: [],
    doorIds: [],
  },
  14: {
    objectiveIds: ["l5_cornice_barrier", "valve:l5_valve_1", "frost:l5_crystal_frost_door", "push:l5_cave_prism_block"],
    itemIds: [],
    secretIds: [],
    doorIds: [],
  },
  15: {
    objectiveIds: ["l5_machine_melt", "l5_machine_gear", "l5_machine_core", "l5_skylift_lever"],
    itemIds: ["m15_thermal_pack"],
    secretIds: ["l5_warm_spring_tunnel"],
    doorIds: [],
  },
  16: {
    objectiveIds: ["l6_m16_crystal_lit", "m16_escort_safe", "guard:l6_g16_b", "grapple:l6_sky_rope_1"],
    itemIds: [],
    secretIds: [],
    doorIds: [],
  },
  17: {
    objectiveIds: ["l6_breaker_box", "l6_plaza_family", "l6_storm_drain", "l6_east_awning_warn", "push:l6_south_gear_block"],
    itemIds: [],
    secretIds: [],
    doorIds: [],
  },
  18: {
    objectiveIds: ["l6_beacon_1", "l6_beacon_2", "l6_beacon_3", "l6_summit_bell", "l6_m18_crystal_lit", "l6_summit_hub", "guard:l6_g18_b"],
    itemIds: [],
    secretIds: [],
    doorIds: [],
  },
};

export function getMissionObjectiveIds(missionId) {
  return MISSION_RESET_MAP[Number(missionId)] || {
    objectiveIds: [],
    itemIds: [],
    secretIds: [],
    doorIds: [],
  };
}

function asSet(val) {
  if (val instanceof Set) return val;
  if (Array.isArray(val)) return new Set(val);
  return new Set();
}

function findEntity(list, id) {
  return (list || []).find((x) => x.id === id) || null;
}

function finalizeGuidance(missionId, steps) {
  if (!steps.length) {
    return {
      missionId,
      stepIndex: 1,
      totalSteps: 1,
      currentObjective: "Mission ready — check the area around you",
      hint1: "Follow the glowing arrow on your screen.",
      hint2: "Walk toward the yellow marker and press [E].",
      hint3: "Follow the yellow arrow to the marked spot and press [E] to finish.",
      target: null,
      rescueObstacle: {
        id: "",
        kind: "none",
        label: "",
        confirmMessage: "",
        canSkip: false,
        blockedReason: "No obstacle left to skip here.",
      },
    };
  }

  const remaining = steps.filter((s) => !s.done);
  const doneCount = steps.length - remaining.length;
  const active = remaining[0] || steps[steps.length - 1];
  const isComplete = remaining.length === 0;
  const isFinalStep = Boolean(active.isFinale) || remaining.length <= 1;
  const canSkip = !isComplete && !isFinalStep && Boolean(active.obstacleId);

  const blockedReason = isComplete
    ? "This mission is already finished."
    : isFinalStep
    ? "The last step of a mission cannot be skipped with a Rescue Key. Follow Hint 3 to finish!"
    : "This step cannot be skipped.";

  return {
    missionId,
    stepIndex: Math.min(steps.length, doneCount + 1),
    totalSteps: steps.length,
    currentObjective: active.objective,
    hint1: active.hint1,
    hint2: active.hint2,
    hint3: active.hint3,
    target: active.target || null,
    rescueObstacle: {
      id: active.obstacleId || "",
      kind: active.obstacleKind || "none",
      label: active.obstacleLabel || active.objective,
      confirmMessage: canSkip
        ? `Use 1 Rescue Key to skip "${active.obstacleLabel || active.objective}" and move to the next step?`
        : blockedReason,
      canSkip,
      blockedReason: canSkip ? "" : blockedReason,
    },
  };
}

/**
 * Resolves exact step-by-step guidance for the current active mission.
 * Accepts either a live BazaarScene or a plain state snapshot (great for tests).
 */
export function resolveMissionGuidance(sceneOrSnapshot = {}) {
  const mId = Number(sceneOrSnapshot.missionId || 1);
  const player = sceneOrSnapshot.player || { x: 0, y: 0 };
  const fanoosActive = Boolean(sceneOrSnapshot.fanoosActive);
  const completedObjectives = asSet(sceneOrSnapshot.completedObjectives);
  const collectedItems = asSet(sceneOrSnapshot.collectedMissionItems);
  const collectedClues = asSet(sceneOrSnapshot.collectedClues);
  const revealedSecrets = asSet(sceneOrSnapshot.revealedSecrets);
  const openedDoors = asSet(sceneOrSnapshot.openedDoors);

  const taskDone = (id) =>
    Boolean(findEntity(sceneOrSnapshot.taskNodeEntities, id)?.done) || completedObjectives.has(id);
  const blockDone = (id) =>
    Boolean(findEntity(sceneOrSnapshot.pushBlockEntities, id)?.placed) ||
    completedObjectives.has(`push:${id}`);
  const guardDone = (id) => {
    const g = findEntity(sceneOrSnapshot.guardEntities, id);
    return Boolean(g?.resolved) || completedObjectives.has(`guard:${id}`);
  };
  const leverDone = (id) => {
    const lv = findEntity(sceneOrSnapshot.leverEntities, id);
    return Boolean(lv?.pulled) || completedObjectives.has(`lever:${id}`);
  };
  const lotusDone = (id) => {
    const lt = findEntity(sceneOrSnapshot.lotusEntities, id);
    return Boolean(lt?.bloomed) || completedObjectives.has(`lotus:${id}`);
  };
  const boarDone = (id) => {
    const b = findEntity(sceneOrSnapshot.boarEntities, id);
    return Boolean(b?.distracted) || completedObjectives.has(`boar:${id}`);
  };
  const secretDone = (id) => {
    const sw = findEntity(sceneOrSnapshot.secretWallEntities, id);
    return Boolean(sw?.opened) || revealedSecrets.has(id);
  };
  const valveDone = (id) => {
    const sv = findEntity(sceneOrSnapshot.steamValveEntities, id);
    return Boolean(sv?.opened) || completedObjectives.has(`valve:${id}`);
  };
  const frostDone = (id) => {
    const fd = findEntity(sceneOrSnapshot.frostDoorEntities, id);
    return Boolean(fd?.melted) || completedObjectives.has(`frost:${id}`);
  };
  const itemDone = (id) => {
    const it = findEntity(sceneOrSnapshot.missionItemEntities, id);
    return Boolean(it?.collected) || collectedItems.has(id);
  };
  const kiteRingDone = (id) => {
    const kr = findEntity(sceneOrSnapshot.kiteRingEntities, id);
    return Boolean(kr?.cleared) || completedObjectives.has(`kitering:${id}`);
  };
  const mirrorAligned = (id) => Boolean(findEntity(sceneOrSnapshot.sunMirrorEntities, id)?.aligned);
  const receiverDone = (id, objId) => {
    const cr = findEntity(sceneOrSnapshot.crystalReceiverEntities, id);
    return Boolean(cr?.lit) || (objId ? completedObjectives.has(objId) : false);
  };
  const duckDone = (id) => {
    const dk = findEntity(sceneOrSnapshot.ducklingEntities, id);
    return Boolean(dk?.rescued) || completedObjectives.has(`duck:${id}`);
  };

  if (mId === 1) {
    return finalizeGuidance(mId, [
      {
        done: itemDone("m1_chai_parcel"),
        obstacleId: "m1_chai_parcel",
        obstacleKind: "missionItem",
        obstacleLabel: "Bread Basket",
        objective: "Pick up the Bread Basket outside Amina's Bakery [E]",
        hint1: "Two shops need food today: Gulzar Chai Stall needs the Bread Basket, and Bano's Market Shop needs the Herbal Tea Basket!",
        hint2: "Walk along the sidewalk north of Market Road to pick up the Bread Basket outside Amina's Bakery.",
        hint3: "1. Watch for carts and rickshaws on Market Road. 2. Pick up the Bread Basket outside Amina's Bakery [E].",
        target: { x: 355, y: 775, label: "Get Bread Basket [E]" },
      },
      {
        done: blockDone("l1_spice_crate"),
        obstacleId: "l1_spice_crate",
        obstacleKind: "pushBlock",
        obstacleLabel: "Tea & Sugar Box",
        objective: "Push the Tea & Sugar Box east onto the yellow mark",
        hint1: "Look east of Amina's Bakery for the wooden Tea & Sugar Box.",
        hint2: "Stand on the left side of the Tea & Sugar Box and push it right onto the glowing mark by the Chai Stall.",
        hint3: "1. Walk east to the Tea & Sugar Box above Market Road. 2. Push it straight right onto the glowing circle.",
        target: { x: 500, y: 675, label: "Push Tea & Sugar Box East" },
      },
      {
        done: taskDone("l1_chai_stall"),
        obstacleId: "l1_chai_stall",
        obstacleKind: "taskNode",
        obstacleLabel: "Gulzar Chai Stall",
        objective: "Give the Bread Basket to Gulzar Chai Stall [E]",
        hint1: "Bring the Bread Basket to Gulzar Chai Stall on the west side of the square!",
        hint2: "Stand by Gulzar Chai Stall and press [E] to drop off the Bread Basket.",
        hint3: "1. Walk east to Gulzar Chai Stall north of Market Road. 2. Press [E] to give them the Bread Basket.",
        target: { x: 780, y: 745, label: "Give Bread to Chai Stall [E]" },
      },
      {
        done: itemDone("m1_herb_basket"),
        obstacleId: "m1_herb_basket",
        obstacleKind: "missionItem",
        obstacleLabel: "Herbal Tea Basket",
        objective: "Pick up the Herbal Tea Basket in North Square Alley [E]",
        hint1: "Bano's Market Shop needs the Herbal Tea Basket from the shaded alley north of Gulzar Square!",
        hint2: "Walk north-east from the square toward Woodworker's Shop and pick up the Herbal Tea Basket.",
        hint3: "1. Walk north-east above Gulzar Square near Woodworker's Shop. 2. Pick up the Herbal Tea Basket [E].",
        target: { x: 1380, y: 625, label: "Get Herbal Basket [E]" },
      },
      {
        done: taskDone("l1_bano_counter"),
        obstacleId: "l1_bano_counter",
        obstacleKind: "taskNode",
        obstacleLabel: "Bano's Market Shop",
        objective: "Give the Herbal Tea Basket to Bano's Market Shop [E]",
        hint1: "Take the Herbal Tea Basket east to Bano's Market Shop!",
        hint2: "Walk south-east to Bano's Market Shop and press [E] to hand over the Herbal Tea Basket.",
        hint3: "1. Walk east past Gulzar Square to Bano's Market Shop. 2. Press [E] to give her the Herbal Tea Basket.",
        target: { x: 1660, y: 755, label: "Give Herbs to Bano's Shop [E]" },
      },
      {
        done: taskDone("l1_market_bell"),
        isFinale: true,
        obstacleId: "",
        obstacleKind: "taskNode",
        obstacleLabel: "Square Market Bell",
        objective: "Ring the Square Market Bell in Gulzar Square [E]",
        hint1: "Both shops have their baskets! Head back to the center of Gulzar Square.",
        hint2: "Walk to the center of Gulzar Square and press [E] on the Square Market Bell.",
        hint3: "1. Walk to the center of Gulzar Square. 2. Press [E] at the Square Market Bell to finish Mission 1.",
        target: { x: 1185, y: 730, label: "Ring Market Bell [E]" },
      },
    ]);
  }

  if (mId === 2) {
    return finalizeGuidance(mId, [
      {
        done: taskDone("l1_art_sketch_1"),
        obstacleId: "l1_art_sketch_1",
        obstacleKind: "taskNode",
        obstacleLabel: "Workshop Lotus Paint Pattern",
        objective: "Pick up the Lotus Paint Pattern outside Woodworker's Shop [E]",
        hint1: "Artist Hamza needs both paint patterns before you can fix the Truck-Art Village Arch!",
        hint2: "Walk north-east from Gulzar Square toward Woodworker's Shop and press [E] on the Lotus Paint Pattern.",
        hint3: "1. Walk north-east from Gulzar Square to the door of Woodworker's Shop. 2. Press [E] to pick up the Lotus Paint Pattern.",
        target: { x: 1525, y: 445, label: "Take Lotus Pattern [E]" },
      },
      {
        done: taskDone("l1_art_sketch_2"),
        obstacleId: "l1_art_sketch_2",
        obstacleKind: "taskNode",
        obstacleLabel: "Grove Peacock Paint Pattern",
        objective: "Sneak into Olive Grove and get the Peacock Paint Pattern [E]",
        hint1: "Painter Zayd is watching the Olive Grove east—hide in bushes [Shift] or toss a pebble [Q] to turn him around!",
        hint2: "Slip quietly into the Olive Grove east and press [E] on the Peacock Paint Pattern.",
        hint3: "1. Hide in bushes [Shift] or toss a pebble [Q] away from Painter Zayd. 2. Pick up the Peacock Paint Pattern [E] in the north Olive Grove.",
        target: { x: 1905, y: 555, label: "Take Peacock Pattern [E]" },
      },
      {
        done: taskDone("l1_truck_art_arch"),
        isFinale: true,
        obstacleId: "",
        obstacleKind: "taskNode",
        obstacleLabel: "Truck-Art Village Arch",
        objective: "Paint the Truck-Art Village Arch in Gulzar Square [E]",
        hint1: "You have both paint patterns! Go back to the Truck-Art Arch on the north side of Gulzar Square.",
        hint2: "Press [E] on the Truck-Art Arch and turn all 4 painted tiles upright.",
        hint3: "1. Return to the north side of Gulzar Square. 2. Press [E] on the Truck-Art Arch and tap each tile (or press 1–4) until all 4 face up!",
        target: { x: 1200, y: 645, label: "Paint Truck-Art Arch [E]" },
      },
    ]);
  }

  if (mId === 3) {
    const roadGuardResolved = guardDone("l1_road_guard") || player.x <= 985 || itemDone("m3_insulin_pack");
    return finalizeGuidance(mId, [
      {
        done: roadGuardResolved,
        obstacleId: "l1_road_guard",
        obstacleKind: "guard",
        obstacleLabel: "Road Guard Asim",
        objective: "Talk to Road Guard Asim on Market Road [E]",
        hint1: "Ride the Teal Village Bike [E] north over the bridge to reach Market Road.",
        hint2: "Busy rickshaws and carts fill Market Road—talk to Road Guard Asim [E] so he lets you through.",
        hint3: "1. Cross the river bridge north to Market Road. 2. Press [E] to talk to Road Guard Asim (or take the quiet Prayer Hall Alley north!).",
        target: { x: 1020, y: 895, label: "Talk to Guard Asim [E]" },
      },
      {
        done: itemDone("m3_insulin_pack"),
        obstacleId: "m3_insulin_pack",
        obstacleKind: "missionItem",
        obstacleLabel: "Clinic Medicine Box",
        objective: "Pick up the Clinic Medicine Box outside Amina's Bakery [E]",
        hint1: "Go west along Market Road (or take the quiet north Prayer Hall Alley) to avoid busy carts!",
        hint2: "Pick up the Clinic Medicine Box waiting outside Amina's Bakery & Health Post.",
        hint3: "1. Head west along Market Road or the quiet north Prayer Hall Alley. 2. Pick up the Clinic Medicine Box outside Amina's Bakery.",
        target: { x: 285, y: 775, label: "Get Medicine Box [E]" },
      },
      {
        done: taskDone("l1_clinic_dropoff"),
        isFinale: true,
        obstacleId: "",
        obstacleKind: "taskNode",
        obstacleLabel: "Riverside Clinic",
        objective: "Bring the Clinic Medicine Box to Riverside Clinic [E]",
        hint1: "Head back east and cross the river bridge south to Riverside Clinic.",
        hint2: "Bring the Clinic Medicine Box to the glowing spot at Riverside Clinic and press [E].",
        hint3: "1. Return east, cross the river bridge south, and head east. 2. Press [E] at Riverside Clinic to finish Mission 3.",
        target: { x: 1590, y: 1405, label: "Give Medicine to Clinic [E]" },
      },
    ]);
  }

  if (mId === 4) {
    const ringsAllDone = kiteRingDone("l2_m4_ring_1") && kiteRingDone("l2_m4_ring_2") && kiteRingDone("l2_m4_ring_3");
    const launched = Boolean(sceneOrSnapshot.kiteEntity?.launched) || ringsAllDone;
    return finalizeGuidance(mId, [
      {
        done: taskDone("l2_m4_tangled_1"),
        obstacleId: "l2_m4_tangled_1",
        obstacleKind: "taskNode",
        obstacleLabel: "Tangled Kite #1 (Trail Tree)",
        objective: "Untangle Stuck Kite #1 along the trail trees [E]",
        hint1: "Free all 3 stuck kites before ringing the Chime Post!",
        hint2: "Walk north-east off the trail near the trees and press [E] on Stuck Kite #1.",
        hint3: "1. Walk toward Stuck Kite #1 by the trees above the trail. 2. Press [E] to free it into the wind.",
        target: { x: 410, y: 745, label: "Untangle Kite #1 [E]" },
      },
      {
        done: taskDone("l2_m4_tangled_2"),
        obstacleId: "l2_m4_tangled_2",
        obstacleKind: "taskNode",
        obstacleLabel: "Tangled Kite #2 (Wood Bridge)",
        objective: "Untangle Stuck Kite #2 above Bamboo Bridge [E]",
        hint1: "Two more stuck kites are caught in the trees near Bamboo Bridge!",
        hint2: "Walk north of Bamboo Bridge and press [E] on Stuck Kite #2.",
        hint3: "1. Walk east along the upper ridge above Bamboo Bridge. 2. Press [E] to free Stuck Kite #2.",
        target: { x: 680, y: 735, label: "Untangle Kite #2 [E]" },
      },
      {
        done: taskDone("l2_m4_tangled_3"),
        obstacleId: "l2_m4_tangled_3",
        obstacleKind: "taskNode",
        obstacleLabel: "Tangled Kite #3 (Chime Terrace)",
        objective: "Untangle Stuck Kite #3 beside Chime Terrace [E]",
        hint1: "One last stuck kite waits on the west tree edge of Chime Terrace.",
        hint2: "Walk east near the edge of Chime Terrace and press [E] on Stuck Kite #3.",
        hint3: "1. Walk to the west tree edge of Chime Terrace. 2. Press [E] to free Stuck Kite #3.",
        target: { x: 945, y: 725, label: "Untangle Kite #3 [E]" },
      },
      ...(ringsAllDone
        ? []
        : [
            {
              done: launched,
              obstacleId: "",
              obstacleKind: "taskNode",
              obstacleLabel: "Yellow Kite Pad",
              objective: "Fly the Yellow Kite from the trail pad [E]",
              hint1: "Spinning Wind Vanes show which way the hill wind carries your kite!",
              hint2: "Walk to the glowing Kite Pad on Kite Breeze Trail and press [E].",
              hint3: "1. Walk to the Yellow Kite pad on Kite Breeze Trail. 2. Press [E] to fly your kite (tap [Q] anytime to pull the string!).",
              target: { x: 310, y: 890, label: "Fly Yellow Kite [E]" },
            },
          ]),
      {
        done: kiteRingDone("l2_m4_ring_1"),
        obstacleId: "l2_m4_ring_1",
        obstacleKind: "kiteRing",
        obstacleLabel: "Breeze Ring #1",
        objective: "Fly your kite through Breeze Ring #1",
        hint1: "Walk steadily east along the trail—your kite floats above you in the breeze!",
        hint2: "Walk east past the Trail Wind Vane (tap [Q] to pull your kite closer) through Breeze Ring #1.",
        hint3: "1. Walk east past the Trail Wind Vane so your Yellow Kite passes through the glowing ring.",
        target: { x: 520, y: 855, label: "Fly Kite Through Ring #1" },
      },
      {
        done: kiteRingDone("l2_m4_ring_2"),
        obstacleId: "l2_m4_ring_2",
        obstacleKind: "kiteRing",
        obstacleLabel: "Bridge Breeze Ring #2",
        objective: "Cross Bamboo Bridge and catch Breeze Ring #2",
        hint1: "Cross east over Bamboo Bridge—mind the gentle cart passing south!",
        hint2: "Guide your flying kite across the bridge through Breeze Ring #2.",
        hint3: "1. Cross east across Bamboo Bridge (use [Q] to reel string if needed). 2. Pass through Bridge Breeze Ring #2.",
        target: { x: 770, y: 855, label: "Fly Kite Through Ring #2" },
      },
      {
        done: kiteRingDone("l2_m4_ring_3"),
        obstacleId: "l2_m4_ring_3",
        obstacleKind: "kiteRing",
        obstacleLabel: "Terrace Ring #3",
        objective: "Climb onto Chime Terrace for Terrace Ring #3",
        hint1: "Step up onto the Chime Terrace flagstones east!",
        hint2: "Steer your kite through the third sky ring at the edge of Chime Terrace.",
        hint3: "1. Walk onto Chime Terrace and steer past Terrace Ring #3.",
        target: { x: 1010, y: 810, label: "Fly Kite Through Ring #3" },
      },
      {
        done: taskDone("l2_kite_post_m4"),
        isFinale: true,
        obstacleId: "",
        obstacleKind: "taskNode",
        obstacleLabel: "Terrace Kite Chime Post",
        objective: "Ring the Terrace Kite Chime Post [E]",
        hint1: "All 3 tangled kites are free and all 3 breeze rings are done!",
        hint2: "Walk north-east on Chime Terrace and press [E] on the Terrace Kite Chime Post.",
        hint3: "1. Walk to the glowing Chime Post on Chime Terrace. 2. Press [E] to ring the hill chimes and finish Mission 4.",
        target: { x: 1120, y: 745, label: "Ring Chime Post [E]" },
      },
    ]);
  }

  if (mId === 5) {
    const ringsAllDone = kiteRingDone("l2_m5_ring_1") && kiteRingDone("l2_m5_ring_2") && kiteRingDone("l2_m5_ring_3");
    const launched = Boolean(sceneOrSnapshot.kiteEntity?.launched) || ringsAllDone;
    return finalizeGuidance(mId, [
      {
        done: taskDone("l2_m5_windmill_1"),
        obstacleId: "l2_m5_windmill_1",
        obstacleKind: "taskNode",
        obstacleLabel: "West Hill Windmill #1",
        objective: "Spin West Hill Windmill #1 first [E]",
        hint1: "Spin the 3 Hill Windmills in order: #1 West -> #2 Ridge -> #3 Lookout!",
        hint2: "Walk north-west on Chime Terrace to Windmill #1 and press [E].",
        hint3: "1. Go north-west above Chime Terrace to West Hill Windmill #1. 2. Press [E] to set its sails spinning.",
        target: { x: 940, y: 610, label: "Spin Windmill #1 [E]" },
      },
      {
        done: taskDone("l2_m5_windmill_2"),
        obstacleId: "l2_m5_windmill_2",
        obstacleKind: "taskNode",
        obstacleLabel: "Ridge Peak Windmill #2",
        objective: "Spin Ridge Peak Windmill #2 next [E]",
        hint1: "Head uphill to Ridge Peak Windmill #2!",
        hint2: "Walk north-east toward the ridge summit and press [E] on Windmill #2.",
        hint3: "1. Walk uphill to Ridge Peak Windmill #2. 2. Press [E] to spin it.",
        target: { x: 1190, y: 520, label: "Spin Windmill #2 [E]" },
      },
      {
        done: taskDone("l2_m5_windmill_3"),
        obstacleId: "l2_m5_windmill_3",
        obstacleKind: "taskNode",
        obstacleLabel: "Lookout Cliff Windmill #3",
        objective: "Spin Lookout Cliff Windmill #3 [E]",
        hint1: "One final windmill sits beside Lookout Hut!",
        hint2: "Climb north-east to Lookout Cliff Windmill #3 and press [E].",
        hint3: "1. Walk north-east below Lookout Hut. 2. Press [E] on Windmill #3 so all 3 spin together.",
        target: { x: 1320, y: 360, label: "Spin Windmill #3 [E]" },
      },
      ...(ringsAllDone
        ? []
        : [
            {
              done: launched,
              obstacleId: "",
              obstacleKind: "taskNode",
              obstacleLabel: "Red Kite Pad",
              objective: "Fly the Red Kite from Chime Terrace [E]",
              hint1: "Wind Vanes flash right before the hill wind changes direction!",
              hint2: "Press [E] on the Red Kite pad beside Chime Terrace to fly your kite.",
              hint3: "1. Stand by the Red Kite pad on Chime Terrace and press [E].",
              target: { x: 1050, y: 750, label: "Fly Red Kite [E]" },
            },
          ]),
      {
        done: taskDone("l2_hiker_west"),
        obstacleId: "l2_hiker_west",
        obstacleKind: "taskNode",
        obstacleLabel: "Warn West Hiker",
        objective: "Warn the West Hiker away from the smoke [E]",
        hint1: "Keep an eye on your fresh air bar near the south fire smoke!",
        hint2: "Go to the west edge above the smoke and press [E] to warn the West Hiker.",
        hint3: "1. Stay uphill of glowing embers and press [E] at the West Hiker post.",
        target: { x: 900, y: 845, label: "Warn West Hiker [E]" },
      },
      {
        done: taskDone("l2_hiker_east"),
        obstacleId: "l2_hiker_east",
        obstacleKind: "taskNode",
        obstacleLabel: "Warn East Hiker",
        objective: "Warn the East Hiker away from the smoke [E]",
        hint1: "Step north into clean air if your fresh air bar drops.",
        hint2: "Walk east across the terrace to the East Hiker post and press [E].",
        hint3: "1. Catch fresh air on higher ground if needed, then press [E] at the East Hiker post.",
        target: { x: 1410, y: 825, label: "Warn East Hiker [E]" },
      },
      {
        done: kiteRingDone("l2_m5_ring_1"),
        obstacleId: "l2_m5_ring_1",
        obstacleKind: "kiteRing",
        obstacleLabel: "Ridge Wind Ring #1",
        objective: "Fly your Red Kite through Ridge Ring #1",
        hint1: "Watch the shifting wind indicator and ride the breeze north!",
        hint2: "Guide your kite through Ridge Wind Ring #1 above the terrace.",
        hint3: "1. Walk north-west above Chime Terrace with your launched kite to clear Ring #1.",
        target: { x: 960, y: 650, label: "Clear Ridge Ring #1" },
      },
      {
        done: kiteRingDone("l2_m5_ring_2"),
        obstacleId: "l2_m5_ring_2",
        obstacleKind: "kiteRing",
        obstacleLabel: "Summit Draft Ring #2",
        objective: "Catch Summit Draft Ring #2",
        hint1: "Use [Q] to reel your kite closer during crosswinds!",
        hint2: "Move east toward the lookout path to steer your kite through Ring #2.",
        hint3: "1. Walk north-east toward the lookout trail to clear Summit Draft Ring #2.",
        target: { x: 1210, y: 580, label: "Clear Draft Ring #2" },
      },
      {
        done: kiteRingDone("l2_m5_ring_3"),
        obstacleId: "l2_m5_ring_3",
        obstacleKind: "kiteRing",
        obstacleLabel: "Lookout Sky Ring #3",
        objective: "Catch Lookout Sky Ring #3 below Lookout Hut",
        hint1: "Head straight north up the cliff trail!",
        hint2: "Pass below Lookout Hut to steer your kite through Ring #3.",
        hint3: "1. Follow the uphill trail north to clear Lookout Sky Ring #3.",
        target: { x: 1185, y: 410, label: "Clear Sky Ring #3" },
      },
      {
        done: taskDone("l2_upwind_rally"),
        isFinale: true,
        obstacleId: "",
        obstacleKind: "taskNode",
        obstacleLabel: "Lookout Safe Post",
        objective: "Raise the Safe Flag at Lookout Hut [E]",
        hint1: "All 3 Hill Windmills are spinning, hikers are warned, and all 3 rings are done!",
        hint2: "Step up to Lookout Safe Post in front of the hut and press [E].",
        hint3: "1. Walk to the glowing Safe Post in front of Lookout Hut and press [E] to finish Mission 5.",
        target: { x: 1120, y: 315, label: "Raise Safe Flag [E]" },
      },
    ]);
  }

  if (mId === 6) {
    const latchOpened = taskDone("l2_yard_latch") || openedDoors.has("l2_greenhouse_door");
    const needGuardClear = !guardDone("l2_logger_guard_ext") && player.y > 750;
    const clueFound = collectedClues.has("m2c_greenhouse_keynote") || guardDone("l2_logger_guard_ext");
    const ringsAllDone = kiteRingDone("l2_m6_ring_1") && kiteRingDone("l2_m6_ring_2") && kiteRingDone("l2_m6_ring_3");
    const launched = Boolean(sceneOrSnapshot.kiteEntity?.launched) || ringsAllDone;

    return finalizeGuidance(mId, [
      ...(ringsAllDone
        ? []
        : [
            {
              done: launched,
              obstacleId: "",
              obstacleKind: "taskNode",
              obstacleLabel: "Kite Race Pad",
              objective: "Start the Kite Race at Ranger Salma's post [E]",
              hint1: "Starting the race begins the clock — fly through Festival Gates #1 -> #2 -> #3 in order!",
              hint2: "Press [E] on the Kite Race pad near Wood Yard Road.",
              hint3: "1. Stand by the glowing kite beside Ranger Salma and press [E] to start the race.",
              target: { x: 1580, y: 845, label: "Start Kite Race [E]" },
            },
          ]),
      {
        done: kiteRingDone("l2_m6_ring_1"),
        obstacleId: "l2_m6_ring_1",
        obstacleKind: "kiteRing",
        obstacleLabel: "Festival Gate #1",
        objective: "Fly through Festival Gate #1 along the road",
        hint1: "Head east first to hit Festival Gate #1 before #2!",
        hint2: "Walk east along Wood Yard Road toward the locked yard gate.",
        hint3: "1. Walk east along the road to pass your kite through Festival Gate #1.",
        target: { x: 1755, y: 830, label: "Fly Through Gate #1" },
      },
      {
        done: kiteRingDone("l2_m6_ring_2"),
        obstacleId: "l2_m6_ring_2",
        obstacleKind: "kiteRing",
        obstacleLabel: "Festival Gate #2",
        objective: "Sweep east around the wall through Festival Gate #2",
        hint1: "Gate #2 floats beside the eastern side wall near the Yard Latch!",
        hint2: "Walk east around the Wood Yard outer corner to clear Festival Gate #2.",
        hint3: "1. Move around the east corner of the Wood Yard to clear Festival Gate #2.",
        target: { x: 2170, y: 765, label: "Fly Through Gate #2" },
      },
      {
        done: latchOpened,
        obstacleId: "l2_yard_latch",
        obstacleKind: "taskNode",
        obstacleLabel: "Side Yard Latch",
        objective: "Pull the Side Yard Latch on the outside east wall [E]",
        hint1: "The front Wood Yard gate is locked from outside.",
        hint2: "Step north along the right outer wall and press [E] on the Side Yard Latch.",
        hint3: "1. Walk north along the east side wall and press [E] on the Side Yard Latch.",
        target: { x: 2175, y: 685, label: "Open Side Latch [E]" },
      },
      ...(needGuardClear
        ? [
            {
              done: clueFound,
              obstacleId: "m2c_greenhouse_keynote",
              obstacleKind: "clue",
              obstacleLabel: "Yard Gate Note",
              objective: "Check the note west of the Wood Yard gate [E]",
              hint1: "Yard Hauler Tariq won't move unless you show him proof of fake wood tags.",
              hint2: "Look just west of the Wood Yard gate along the road for a paper clue and press [E].",
              hint3: "1. Walk left from the front gate to the note on Wood Yard Road. 2. Press [E] to read it.",
              target: { x: 1700, y: 830, label: "Check Gate Note [E]" },
            },
            {
              done: guardDone("l2_logger_guard_ext"),
              obstacleId: "l2_logger_guard_ext",
              obstacleKind: "guard",
              obstacleLabel: "Yard Hauler Tariq",
              objective: "Show the note to Yard Hauler Tariq at the gate [E]",
              hint1: "Bring your proof back to the worker guarding the south yard door.",
              hint2: "Stand near Yard Hauler Tariq at the Wood Yard gate and press [E].",
              hint3: "1. Walk back to the front gate of the Wood Yard and press [E] to talk to Tariq.",
              target: { x: 1910, y: 795, label: "Talk to Tariq [E]" },
            },
          ]
        : []),
      {
        done: taskDone("l2_yard_birds"),
        obstacleId: "l2_yard_birds",
        obstacleKind: "taskNode",
        obstacleLabel: "Trapped Songbirds",
        objective: "Sneak inside and free the Trapped Songbirds [E]",
        hint1: "Hide in bushes [Shift] or toss a pebble [Q] to turn the inside guard!",
        hint2: "Go to the north-east corner inside the Wood Yard and press [E] on the bird cage.",
        hint3: "1. Wait until the inside guard walks west (or toss a pebble [Q]). 2. Go to the top-right cage and press [E].",
        target: { x: 2045, y: 515, label: "Free Songbirds [E]" },
      },
      {
        done: secretDone("l2_vine_wall"),
        obstacleId: "l2_vine_wall",
        obstacleKind: "secretWall",
        obstacleLabel: "Hidden Wood Wall",
        objective: "Shine your Lamp [F] on the Hidden Wood Wall inside",
        hint1: "There is a secret back room inside the Wood Yard!",
        hint2: "Walk near the middle wall inside the yard and turn ON your Lamp [F] to open it.",
        hint3: "1. Stand in front of the cracked wood wall inside the yard. 2. Press [F] to shine your Lamp and open it.",
        target: { x: 1865, y: 580, label: "Shine Lamp on Wall [F]" },
      },
      {
        done: itemDone("m6_logging_ledger"),
        obstacleId: "m6_logging_ledger",
        obstacleKind: "missionItem",
        obstacleLabel: "Fake Wood Book",
        objective: "Grab the Fake Wood Book behind the hidden wall [E]",
        hint1: "The proof Ranger Salma needs is sitting in the newly opened back room.",
        hint2: "Walk north behind the opened wall and pick up the Fake Wood Book [E].",
        hint3: "1. Step into the secret back room and grab the Fake Wood Book.",
        target: { x: 1910, y: 505, label: "Get Fake Wood Book [E]" },
      },
      {
        done: kiteRingDone("l2_m6_ring_3"),
        obstacleId: "l2_m6_ring_3",
        obstacleKind: "kiteRing",
        obstacleLabel: "Festival Gate #3",
        objective: "Catch Festival Gate #3 outside the yard gate",
        hint1: "Head out the front yard gate toward Ranger Salma on the west road!",
        hint2: "Pass near the final sky gate just east of Ranger Salma's post.",
        hint3: "1. Exit south and walk west toward Ranger Salma to clear Festival Gate #3.",
        target: { x: 1640, y: 785, label: "Fly Through Gate #3" },
      },
      {
        done: taskDone("l2_witness_post"),
        isFinale: true,
        obstacleId: "",
        obstacleKind: "taskNode",
        obstacleLabel: "Ranger Salma Post",
        objective: "Bring the Fake Wood Book to Ranger Salma [E]",
        hint1: "Ranger Salma is waiting right beside Wood Yard Road!",
        hint2: "Walk to Ranger Salma's glowing post west of the Wood Yard and press [E].",
        hint3: "1. Press [E] at Ranger Salma Post to hand over the Fake Wood Book and unlock swimming!",
        target: { x: 1565, y: 920, label: "Give Book to Salma [E]" },
      },
    ]);
  }

  if (mId === 7) {
    const winch1Done = leverDone("l3_sluice_lever");
    const winch2Done = leverDone("l3_sluice_lever_east");
    const winchesRemaining = (winch1Done ? 0 : 1) + (winch2Done ? 0 : 1);
    return finalizeGuidance(mId, [
      {
        done: taskDone("l3_canal_repair_1"),
        obstacleId: "l3_canal_repair_1",
        obstacleKind: "taskNode",
        obstacleLabel: "West Canal Bank Break",
        objective: "Seal the West Canal Bank Break near the dock [E]",
        hint1: "Broken canal banks are leaking water! Seal both bank breaks and secure the ferry + bridge.",
        hint2: "Walk to the glowing West Canal Bank break near the West Canal bank and press [E].",
        hint3: "1. Walk down to the West Canal edge below the Ferry Office. 2. Press [E] to seal the West Canal Bank Break.",
        target: { x: 495, y: 515, label: "Seal West Break [E]" },
      },
      {
        done: taskDone("l3_canal_repair_2"),
        obstacleId: "l3_canal_repair_2",
        obstacleKind: "taskNode",
        obstacleLabel: "Lotus Island Canal Break",
        objective: "Cross to Lotus Island and seal the Island Canal Break [E]",
        hint1: "You can swim ([C] to boost) or hop onto the moving Giant Lily Pads across the canal!",
        hint2: "Cross West Canal onto Lotus Island and press [E] at the broken bank on the west edge.",
        hint3: "1. Ride the Giant West Lily Pad or swim east onto Lotus Island. 2. Press [E] to seal the Island Canal Break.",
        target: { x: 875, y: 565, label: "Seal Island Break [E]" },
      },
      {
        done: taskDone("l3_stranded_ferry"),
        obstacleId: "l3_stranded_ferry",
        obstacleKind: "taskNode",
        obstacleLabel: "Ferry Rope",
        objective: "Tie the Ferry Rope on Lotus Island [E]",
        hint1: "Tie the Ferry Rope on Lotus Island first so you can pull both bridge winches!",
        hint2: "Walk east on Lotus Island to the Ferry Rope post and press [E].",
        hint3: "1. Walk to the Ferry Rope post on north-east Lotus Island. 2. Press [E] to tie it.",
        target: { x: 1040, y: 470, label: "Tie Ferry Rope [E]" },
      },
      {
        done: winch1Done,
        isFinale: winchesRemaining === 1 && !winch1Done,
        obstacleId: winchesRemaining === 1 && !winch1Done ? "" : "l3_sluice_lever",
        obstacleKind: "lever",
        obstacleLabel: "Island Bridge Winch #1",
        objective: "Pull Island Bridge Winch #1 on north Lotus Island [E]",
        hint1: "Pull both bridge winches to lock the North Bridge steady.",
        hint2: "Walk north on Lotus Island to Island Bridge Winch #1 and press [E].",
        hint3: "1. Walk up to the north side of Lotus Island and press [E] on Island Bridge Winch #1.",
        target: { x: 930, y: 310, label: "Pull Winch #1 [E]" },
      },
      {
        done: winch2Done,
        isFinale: winchesRemaining === 1 && !winch2Done,
        obstacleId: winchesRemaining === 1 && !winch2Done ? "" : "l3_sluice_lever_east",
        obstacleKind: "lever",
        obstacleLabel: "Orchard Bridge Winch #2",
        objective: "Cross East Canal on the Giant Lily Pad and pull Winch #2 [E]",
        hint1: "The second bridge winch sits across East Canal on the Mango Orchard bank.",
        hint2: "Ride the Giant Orchard Lily Pad or swim east across the canal, then press [E] on Winch #2.",
        hint3: "1. Step onto the Giant Orchard Lily Pad or swim east across East Canal. 2. Press [E] on Orchard Bridge Winch #2.",
        target: { x: 1760, y: 520, label: "Pull Winch #2 [E]" },
      },
    ]);
  }

  if (mId === 8) {
    const lotusList = [
      { id: "l3_lotus_1", x: 585, y: 920, label: "Night-Lotus Bud #1" },
      { id: "l3_lotus_2", x: 680, y: 920, label: "Night-Lotus Bud #2" },
      { id: "l3_lotus_3", x: 775, y: 920, label: "Night-Lotus Bud #3" },
    ];
    const duckSteps = [
      { id: "l3_duck_1", x: 585, y: 790, label: "Canal Duckling #1" },
      { id: "l3_duck_2", x: 745, y: 1005, label: "Canal Duckling #2" },
      { id: "l3_duck_3", x: 1470, y: 740, label: "Canal Duckling #3" },
    ].map((dk) => ({
      done: duckDone(dk.id),
      obstacleId: dk.id,
      obstacleKind: "duckling",
      obstacleLabel: dk.label,
      objective: `Swim or walk to rescue ${dk.label} to the Safe Nest`,
      hint1: "Three ducklings are floating in the canal — touch them or press [E] to send each one to the Safe Nest on Lotus Island!",
      hint2: `Swim out in the canal to ${dk.label} so it flies safely to the Lotus Island Nest.`,
      hint3: `1. Swim ([C] for a boost) out to ${dk.label}. 2. Touch it or press [E] to send it safely to the nest!`,
      target: { x: dk.x, y: dk.y, label: `Rescue ${dk.label}` },
    }));

    const lotusSteps = lotusList.map((lt) => ({
      done: lotusDone(lt.id),
      obstacleId: lt.id,
      obstacleKind: "lotus",
      obstacleLabel: lt.label,
      objective: `Press [E] near ${lt.label} to open it`,
      hint1: "Closed Night-Lotus buds open into safe floating pads when you press [E] near them (or shine your Lamp [F])!",
      hint2: `Walk to the West Bank edge or swim close to ${lt.label} and press [E] to open it.`,
      hint3: `1. Move beside ${lt.label} on the West Bank or in the canal. 2. Press [E] (or shine Lamp [F]) to bloom it into a pad.`,
      target: { x: lt.x, y: lt.y, label: `Open ${lt.label} [E]` },
    }));

    return finalizeGuidance(mId, [
      {
        done: taskDone("l3_canal_gate_w"),
        obstacleId: "l3_canal_gate_w",
        obstacleKind: "taskNode",
        obstacleLabel: "West Canal Water Gate",
        objective: "Turn the West Canal Water Gate to calm the water [E]",
        hint1: "Calm the fast water in West Canal first before saving the ducklings and opening lotuses!",
        hint2: "Walk north-east along the West Bank to the West Canal Water Gate and press [E].",
        hint3: "1. Walk to the glowing West Canal Water Gate on the West Bank. 2. Press [E] to calm the water.",
        target: { x: 495, y: 830, label: "Turn West Gate [E]" },
      },
      ...duckSteps.slice(0, 2),
      ...lotusSteps,
      {
        done: itemDone("m8_dye_sample"),
        obstacleId: "m8_dye_sample",
        obstacleKind: "missionItem",
        obstacleLabel: "Purple Water Sample",
        objective: "Pick up the Purple Water Sample on south Lotus Island [E]",
        hint1: "Turn your Lamp [F] off so the patrolling guard doesn't spot you easily!",
        hint2: "Sneak across south Lotus Island and pick up the Purple Water Sample [E].",
        hint3: "1. Turn Lamp [F] off and sneak past the guard and ground traps. 2. Pick up the Purple Water Sample south.",
        target: { x: 1175, y: 1030, label: "Get Water Sample [E]" },
      },
      {
        done: guardDone("l3_dumper_1"),
        obstacleId: "l3_dumper_1",
        obstacleKind: "guard",
        obstacleLabel: "Factory Worker Kamran",
        objective: "Show the Purple Water Sample to Factory Worker Kamran [E]",
        hint1: "Kamran won't let you near the pipe valve until he sees proof.",
        hint2: "Walk north to Kamran and press [E] to show him the Purple Water Sample.",
        hint3: "1. Walk north on Lotus Island toward the pipe valve. 2. Press [E] beside Kamran so he steps aside.",
        target: { x: 1095, y: 745, label: "Show Sample to Kamran [E]" },
      },
      {
        done: taskDone("l3_dye_cutoff"),
        obstacleId: "l3_dye_cutoff",
        obstacleKind: "taskNode",
        obstacleLabel: "Dirty Pipe Valve",
        objective: "Shut off the Dirty Pipe Valve behind Kamran [E]",
        hint1: "The purple pipe valve is right behind where Kamran stood.",
        hint2: "Walk up to the Dirty Pipe Valve and press [E] to stop the purple leak.",
        hint3: "1. Step north to the valve handle and press [E] to shut off the dirty pipe.",
        target: { x: 1100, y: 695, label: "Shut Dirty Pipe [E]" },
      },
      duckSteps[2],
      {
        done: taskDone("l3_canal_gate_e"),
        isFinale: true,
        obstacleId: "",
        obstacleKind: "taskNode",
        obstacleLabel: "Clean Water Gate",
        objective: "Open the Clean Water Gate to wash Lotus Pond clean [E]",
        hint1: "All 3 ducklings are safe and the dirty pipe is shut — let clean water flow in!",
        hint2: "Walk east to the edge of Lotus Island and press [E] on the Clean Water Gate.",
        hint3: "1. Walk east to the Clean Water Gate beside East Canal. 2. Press [E] to wash the pond clean and finish Mission 8!",
        target: { x: 1320, y: 845, label: "Open Clean Gate [E]" },
      },
    ]);
  }

  if (mId === 9) {
    return finalizeGuidance(mId, [
      {
        done: taskDone("l3_canal_gate_m9"),
        obstacleId: "l3_canal_gate_m9",
        obstacleKind: "taskNode",
        obstacleLabel: "East Canal Water Gate",
        objective: "Open the East Canal Water Gate to send water to the orchard [E]",
        hint1: "Open the East Canal Water Gate first so fresh water can reach the 3 dry mango trees!",
        hint2: "Walk to the East Canal Water Gate on Lotus Island and press [E].",
        hint3: "1. Walk north-east on Lotus Island to the East Canal Water Gate. 2. Press [E] to send water across East Canal!",
        target: { x: 1320, y: 520, label: "Open East Gate [E]" },
      },
      {
        done: taskDone("l3_irrig_1"),
        obstacleId: "l3_irrig_1",
        obstacleKind: "taskNode",
        obstacleLabel: "North Mango Watering Channel",
        objective: "Open the North Mango Watering Channel [E]",
        hint1: "Cross East Canal into the Mango Orchard and water all 3 dry grove channels!",
        hint2: "Walk north inside the orchard to the first dry channel and press [E].",
        hint3: "1. Cross East Canal onto the orchard bank. 2. Press [E] at the North Mango Watering Channel.",
        target: { x: 1760, y: 620, label: "Water North Channel [E]" },
      },
      {
        done: taskDone("l3_irrig_2"),
        obstacleId: "l3_irrig_2",
        obstacleKind: "taskNode",
        obstacleLabel: "Center Mango Watering Channel",
        objective: "Open the Center Mango Watering Channel [E]",
        hint1: "Walk south through the middle of the mango orchard toward the second dry channel.",
        hint2: "Stand beside the Center Mango Watering Channel and press [E].",
        hint3: "1. Walk into the center path of the Mango Orchard. 2. Press [E] to open the Center Mango Watering Channel.",
        target: { x: 1810, y: 860, label: "Water Center Channel [E]" },
      },
      {
        done: taskDone("l3_irrig_3"),
        obstacleId: "l3_irrig_3",
        obstacleKind: "taskNode",
        obstacleLabel: "South Mango Watering Channel",
        objective: "Open the South Mango Watering Channel [E]",
        hint1: "One last dry channel waits just above Auntie Bano's Mango Stand!",
        hint2: "Walk south to the third watering channel and press [E].",
        hint3: "1. Follow the orchard path south above Auntie Bano's Mango Stand. 2. Press [E] to let cool water flow through.",
        target: { x: 1830, y: 1085, label: "Water South Channel [E]" },
      },
      {
        done: boarDone("l3_boar_north"),
        obstacleId: "l3_boar_north",
        obstacleKind: "boar",
        obstacleLabel: "North Grove Wild Boar",
        objective: "Guide the North Boar onto the green clover with a Pebble [Q]",
        hint1: "Toss a pebble [Q] onto the green clover patch beside the North Boar!",
        hint2: "Stand near the green clover east of the North Boar and press [Q] to guide it off the path.",
        hint3: "1. Walk toward the green clover east of the North Boar. 2. Toss a pebble [Q] onto the clover patch.",
        target: { x: 2210, y: 640, label: "Toss Pebble on Clover [Q]" },
      },
      {
        done: boarDone("l3_boar_south"),
        obstacleId: "l3_boar_south",
        obstacleKind: "boar",
        obstacleLabel: "Orchard Slope Wild Boar",
        objective: "Guide the South Boar onto the green clover with a Pebble [Q]",
        hint1: "One more startled boar is blocking the lower orchard trail.",
        hint2: "Stand near the green clover east of the lower boar and press [Q] to guide it off the trail.",
        hint3: "1. Walk south-east toward the second green clover patch. 2. Press [Q] to toss a pebble onto the clover.",
        target: { x: 2260, y: 940, label: "Toss Pebble on Clover [Q]" },
      },
      {
        done: taskDone("l3_orchard_clear"),
        isFinale: true,
        obstacleId: "",
        obstacleKind: "taskNode",
        obstacleLabel: "Orchard All-Clear Post",
        objective: "Ring the Orchard All-Clear Post [E]",
        hint1: "All 3 watering channels are flowing and both wild boars are eating clover safely!",
        hint2: "Walk south to the Orchard All-Clear Post above Auntie Bano's stand and press [E].",
        hint3: "1. Follow the orchard path south and press [E] at the glowing Orchard All-Clear Post.",
        target: { x: 2150, y: 1105, label: "Ring All-Clear [E]" },
      },
    ]);
  }

  if (mId === 10) {
    return finalizeGuidance(mId, [
      {
        done: taskDone("l4_tide_gauge"),
        obstacleId: "l4_tide_gauge",
        obstacleKind: "taskNode",
        obstacleLabel: "Water Depth Post",
        objective: "Check the Water Depth Post on Coral Beach [E]",
        hint1: "Watch the sea waves and yellow warning bubbles along Coral Cove!",
        hint2: "Walk south to the Water Depth Post on dry sand and press [E].",
        hint3: "1. Walk down to the sand edge above Coral Cove. 2. Press [E] on the Water Depth Post before crossing at Low Tide.",
        target: { x: 460, y: 1210, label: "Check Water Depth [E]" },
      },
      {
        done: taskDone("l4_reef_buoy"),
        obstacleId: "l4_reef_buoy",
        obstacleKind: "taskNode",
        obstacleLabel: "Sea Safety Marker",
        objective: "Cross at Low Tide and check the Sea Safety Marker [E]",
        hint1: "Wait on dry sand until it says Low Tide (Safe), then run across!",
        hint2: "During Low Tide, cross Coral Cove east to the Sea Safety Marker on Middle Sand and press [E].",
        hint3: "1. Wait for Low Tide. 2. Run east to the dry Middle Sand Path and press [E] on the Sea Safety Marker.",
        target: { x: 785, y: 1390, label: "Check Sea Marker [E]" },
      },
      {
        done: taskDone("l4_reef_seagate"),
        isFinale: true,
        obstacleId: "",
        obstacleKind: "taskNode",
        obstacleLabel: "Storm Warning Light",
        objective: "Cross at Low Tide and turn on the Storm Warning Light [E]",
        hint1: "Wait on the dry Middle Sand Path until the next Low Tide before crossing the Outer Reef.",
        hint2: "When the wave drops, go east onto the Outer Sandbar and press [E] on the Storm Warning Light.",
        hint3: "1. Wait safely beside the Sea Safety Marker until High Tide ends. 2. Run east at Low Tide and press [E] on the Storm Warning Light.",
        target: { x: 1040, y: 1440, label: "Turn On Storm Light [E]" },
      },
    ]);
  }

  if (mId === 11) {
    const lights = [
      { id: "l4_cut_light_1", x: 910, y: 860, label: "Bright Pier Light" },
      { id: "l4_cut_light_2", x: 1180, y: 740, label: "Bright Boardwalk Light" },
      { id: "l4_cut_light_3", x: 1445, y: 905, label: "Bright Dune Light" },
    ];
    const allLightsOff = lights.every((l) => taskDone(l.id));
    const turtlesDone =
      (sceneOrSnapshot.hatchlingEntities?.length
        ? sceneOrSnapshot.hatchlingEntities.every((h) => h.reachedSea)
        : false) || completedObjectives.has("hatchlings:m11");

    const lightSteps = lights.map((lt) => ({
      done: taskDone(lt.id),
      obstacleId: lt.id,
      obstacleKind: "taskNode",
      obstacleLabel: lt.label,
      objective: `Turn off the ${lt.label} [E]`,
      hint1: "Bright lights confuse the baby sea turtles so they walk away from the dark sea.",
      hint2: `Walk up to the ${lt.label} switch on Turtle Watch Terrace and press [E] to turn it off.`,
      hint3: `1. Go to the ${lt.label} switch on the terrace. 2. Press [E] to turn it off.`,
      target: { x: lt.x, y: lt.y, label: `Turn Off ${lt.label} [E]` },
    }));

    return finalizeGuidance(mId, [
      ...lightSteps,
      {
        done: allLightsOff && turtlesDone,
        isFinale: true,
        obstacleId: "",
        obstacleKind: "hatchlings",
        obstacleLabel: "Guide Baby Sea Turtles",
        objective: fanoosActive
          ? "Press [F] to turn OFF your Lamp near the baby turtles!"
          : "Let the baby sea turtles walk safely to the sea",
        hint1: fanoosActive
          ? "Your own bright Lamp is keeping the baby turtles confused!"
          : "Keep your Lamp off so starlight guides the baby turtles into the waves.",
        hint2: fanoosActive
          ? "Press [F] to turn your Lamp OFF, then wait while the turtles walk south to the water."
          : "Wait near the south beach edge (with Lamp OFF) until all 3 baby sea turtles reach the sea.",
        hint3: fanoosActive
          ? "1. Press [F] to turn OFF your Lamp. 2. Watch all 3 baby turtles crawl south into the sea!"
          : "1. Make sure all 3 bright beach lights and your Lamp [F] stay OFF. 2. Watch the baby turtles crawl into the sea.",
        target: { x: 1180, y: 1100, label: fanoosActive ? "Turn Lamp OFF [F]" : "Watch Baby Turtles Reach Sea" },
      },
    ]);
  }

  if (mId === 12) {
    return finalizeGuidance(mId, [
      {
        done: taskDone("l4_tide_race_post"),
        obstacleId: "l4_tide_race_post",
        obstacleKind: "taskNode",
        obstacleLabel: "East Sea Path Post",
        objective: "Cross the East Sea Path on Low Tide [E]",
        hint1: "Wait for Low Tide along the East Sea Path, then run across before the high wave returns!",
        hint2: "Cross east across the East Sea Path during Low Tide and press [E] at the East Sea Path Post.",
        hint3: "1. Wait for Low Tide on the dry sand, then run east across the East Sea Path. 2. Press [E] at the Cove Gate Post.",
        target: { x: 1585, y: 1265, label: "Reach Cove Gate Post [E]" },
      },
      {
        done: secretDone("l4_indigo_mural"),
        obstacleId: "l4_indigo_mural",
        obstacleKind: "secretWall",
        obstacleLabel: "Hidden Cove Brick Wall",
        objective: "Enter the Storehouse and shine your Lamp [F] on the Hidden Wall",
        hint1: "Sneak through the west door OR take Sunset Boardwalk north and swing in via the Gold Rope Ring [Q]!",
        hint2: "Inside the Storehouse, stand by the cracked brick wall and turn ON your Lamp [F] to open it.",
        hint3: "1. Enter Cove Storehouse (west door or Sunset Boardwalk Rope [Q]). 2. Press [F] near the cracked brick wall inside.",
        target: { x: 2040, y: 740, label: "Open Hidden Wall [F]" },
      },
      {
        done: itemDone("m12_smuggler_manifest"),
        obstacleId: "m12_smuggler_manifest",
        obstacleKind: "missionItem",
        obstacleLabel: "Stolen Boat List",
        objective: "Pick up the Stolen Boat List behind the hidden wall [E]",
        hint1: "The list of stolen boats is hidden inside the east room of the Storehouse.",
        hint2: "Step through the opened brick wall and pick up the Stolen Boat List [E].",
        hint3: "1. Walk east past the opened wall inside the Storehouse. 2. Pick up the Stolen Boat List.",
        target: { x: 2150, y: 865, label: "Get Stolen Boat List [E]" },
      },
      {
        done: taskDone("l4_breeze_shutter"),
        isFinale: true,
        obstacleId: "",
        obstacleKind: "taskNode",
        obstacleLabel: "Harbor Warning Bell",
        objective: "Ring the Harbor Warning Bell inside the east room [E]",
        hint1: "You have the Stolen Boat List! Warn the harbor guards right from the Storehouse.",
        hint2: "Walk north-east inside the secret room to the Harbor Warning Bell and press [E].",
        hint3: "1. Walk up-right inside the east Storehouse room. 2. Press [E] on the Harbor Warning Bell to finish Mission 12.",
        target: { x: 2215, y: 740, label: "Ring Harbor Warning [E]" },
      },
    ]);
  }

  if (mId === 13) {
    return finalizeGuidance(mId, [
      {
        done: blockDone("l5_ice_hearth_block"),
        obstacleId: "l5_ice_hearth_block",
        obstacleKind: "pushBlock",
        obstacleLabel: "Supply Sled",
        objective: "Push the Supply Sled east along the firm snow rim",
        hint1: "Outer ice is extra slippery so you glide on turns—and stay off the cracking middle pond ice!",
        hint2: "Warm up by fire pots, then push the Supply Sled straight east onto the yellow circle.",
        hint3: "1. Go north to the Supply Sled on the firm south rim. 2. Push it straight east (avoiding cracking ice) onto the mark.",
        target: { x: 430, y: 1155, label: "Push Supply Sled East" },
      },
      {
        done: taskDone("l5_hearth_1"),
        isFinale: true,
        obstacleId: "",
        obstacleKind: "taskNode",
        obstacleLabel: "Lodge Lamp",
        objective: "Skate or walk north into Warmth Lodge with Lamp [F] ON",
        hint1: "Steer smoothly over the slippery outer ice (avoid cracking middle slabs) up to Warmth Lodge north.",
        hint2: "Walk inside Warmth Lodge with your Lamp [F] turned ON to light the Lodge Lamp.",
        hint3: "1. Skate around the safe rim of the pond (skip thin middle cracks). 2. Enter Warmth Lodge and press [F] + [E] at the Lodge Lamp.",
        target: { x: 670, y: 560, label: "Light Lodge Lamp [F]" },
      },
    ]);
  }

  if (mId === 14) {
    return finalizeGuidance(mId, [
      {
        done: taskDone("l5_cornice_barrier"),
        obstacleId: "l5_cornice_barrier",
        obstacleKind: "taskNode",
        obstacleLabel: "Snow Cliff Gate",
        objective: "Duck into Stone Shelters when chutes glow and close the Snow Cliff Gate [E]",
        hint1: "Snowball Chutes glow yellow before snowballs roll down — step inside a Stone Shelter to stay safe!",
        hint2: "Wait for a safe pause past the chute, duck into the Stone Shelter, and press [E] on the Snow Cliff Gate.",
        hint3: "1. Watch the glowing Snowball Chute above Warm Camp and hide in the Stone Shelter when it glows. 2. Reach the Snow Cliff Gate and press [E].",
        target: { x: 1180, y: 840, label: "Close Snow Cliff Gate [E]" },
      },
      {
        done: valveDone("l5_valve_1"),
        obstacleId: "l5_valve_1",
        obstacleKind: "steamValve",
        obstacleLabel: "Hot-Water Tap",
        objective: "Open the Hot-Water Tap at Warm Camp [E]",
        hint1: "You need warm steam to help melt the frozen door into Crystal Cave.",
        hint2: "Walk south of the Warm Camp fire to the Hot-Water Tap and press [E].",
        hint3: "1. Walk south in Warm Camp to the Hot-Water Tap. 2. Press [E] to send warm steam toward Crystal Cave.",
        target: { x: 1140, y: 1180, label: "Open Hot-Water Tap [E]" },
      },
      {
        done: frostDone("l5_crystal_frost_door"),
        obstacleId: "l5_crystal_frost_door",
        obstacleKind: "frostDoor",
        obstacleLabel: "Frozen Cave Door",
        objective: "Melt the Frozen Cave Door with your Lamp [F]",
        hint1: "Duck into the Cave Mouth Stone Shelter if the east Snowball Chute glows!",
        hint2: "Walk north-east to the icy door of Crystal Cave and turn your Lamp [F] ON (or press [E]).",
        hint3: "1. Walk north-east from Warm Camp (hide in the Cave Mouth Stone Shelter if needed). 2. Turn your Lamp [F] ON by the ice door to melt it open.",
        target: { x: 1510, y: 770, label: "Melt Frozen Door [F]" },
      },
      {
        done: blockDone("l5_cave_prism_block"),
        isFinale: true,
        obstacleId: "",
        obstacleKind: "pushBlock",
        obstacleLabel: "Glow Stone",
        objective: "Push the Glow Stone east onto the mark inside Crystal Cave",
        hint1: "Inside Crystal Cave it is warm — look west for the glowing stone block.",
        hint2: "Walk inside the cave to the left side of the Glow Stone and push it right onto its yellow mark.",
        hint3: "1. Walk north into Crystal Cave and go left to the Glow Stone. 2. Push it straight right onto the glowing circle.",
        target: { x: 1420, y: 460, label: "Push Glow Stone East" },
      },
    ]);
  }

  if (mId === 15) {
    return finalizeGuidance(mId, [
      {
        done: secretDone("l5_warm_spring_tunnel"),
        obstacleId: "l5_warm_spring_tunnel",
        obstacleKind: "secretWall",
        obstacleLabel: "Warm Cave Secret Wall",
        objective: "Open the Warm Cave Secret Wall inside east Crystal Cave [F]",
        hint1: "Someone locked the Warmth Pack behind a secret wall inside east Crystal Cave.",
        hint2: "Walk east inside Crystal Cave to the cracked wall and turn your Lamp [F] ON.",
        hint3: "1. Go inside Crystal Cave and walk east to the Warm Cave Secret Wall. 2. Press [F] to open it.",
        target: { x: 2140, y: 500, label: "Open Secret Wall [F]" },
      },
      {
        done: itemDone("m15_thermal_pack"),
        obstacleId: "m15_thermal_pack",
        obstacleKind: "missionItem",
        obstacleLabel: "Warmth Pack",
        objective: "Pick up the Warmth Pack behind the wall",
        hint1: "The Warmth Pack is waiting right inside the secret cave room.",
        hint2: "Walk east past the opened wall to pick up the Warmth Pack.",
        hint3: "1. Step through the opened cave wall. 2. Pick up the Warmth Pack box.",
        target: { x: 2240, y: 500, label: "Get Warmth Pack" },
      },
      {
        done: taskDone("l5_machine_melt"),
        obstacleId: "l5_machine_melt",
        obstacleKind: "taskNode",
        obstacleLabel: "Sky-Lift Machine (1: Melt Ice)",
        objective: "Use Lamp [F] + Warmth Pack to melt ice on the Sky-Lift Machine [E]",
        hint1: "Fix the Sky-Lift Machine in 3 steps: 1. Melt Ice -> 2. Fit Drive Gear -> 3. Power On!",
        hint2: "Walk south out the east cave door (duck into Stone Shelters when snowballs roll!) and press [F] + [E] at Step 1.",
        hint3: "1. Exit south from east Crystal Cave past snowballs and cold wind. 2. With Lamp [F] ON, press [E] on the Sky-Lift Machine.",
        target: { x: 1850, y: 1120, label: "Melt Machine Ice [F]+[E]" },
      },
      {
        done: taskDone("l5_machine_gear"),
        obstacleId: "l5_machine_gear",
        obstacleKind: "taskNode",
        obstacleLabel: "Sky-Lift Machine (2: Fit Gear)",
        objective: "Fit the Drive Gear onto the Sky-Lift Machine [E]",
        hint1: "The ice melted cleanly! Fit the Drive Gear beside the machine.",
        hint2: "Step right to the Drive Gear spot on the machine and press [E].",
        hint3: "1. Walk right to the Drive Gear beside the Sky-Lift Machine and press [E].",
        target: { x: 1945, y: 1135, label: "Fit Drive Gear [E]" },
      },
      {
        done: taskDone("l5_machine_core"),
        obstacleId: "l5_machine_core",
        obstacleKind: "taskNode",
        obstacleLabel: "Sky-Lift Machine (3: Power On)",
        objective: "Turn on power for the Sky-Lift Machine [E]",
        hint1: "Power up the machine so the Sky Lift Switch works!",
        hint2: "Step east to the power core of the Sky-Lift Machine and press [E].",
        hint3: "1. Walk right to the glowing power spot on the Sky-Lift Machine and press [E].",
        target: { x: 2040, y: 1110, label: "Power On Machine [E]" },
      },
      {
        done: taskDone("l5_skylift_lever"),
        isFinale: true,
        obstacleId: "",
        obstacleKind: "taskNode",
        obstacleLabel: "Sky Lift Switch",
        objective: "Pull the Sky Lift Switch [E]",
        hint1: "The Sky-Lift Machine is running — pull the Sky Lift Switch right beside it!",
        hint2: "Walk east to the Sky Lift Switch and press [E].",
        hint3: "1. Walk right to the Sky Lift Switch next to the lift fire and press [E] to ride up to Sky-Terrace Citadel!",
        target: { x: 2120, y: 1100, label: "Start Sky Lift [E]" },
      },
    ]);
  }

  if (mId === 16) {
    const es = sceneOrSnapshot.escortEntity;
    const bridgeDone = receiverDone("l6_m16_receiver", "l6_m16_crystal_lit");
    const escortDone = Boolean(es?.reachedGoal) || completedObjectives.has("m16_escort_safe");
    const distEscort = es ? Math.hypot((player.x || 0) - es.x, (player.y || 0) - es.y) : 0;
    const needPickup = bridgeDone && !escortDone && es && (!es.following || distEscort > 240);

    return finalizeGuidance(mId, [
      {
        done: bridgeDone || mirrorAligned("l6_m16_mirror_1"),
        obstacleId: "l6_m16_mirror_1",
        obstacleKind: "sunMirror",
        obstacleLabel: "Lower Sun Mirror",
        objective: "Swing across the moat [Q] and aim the Lower Sun Mirror UP [E]",
        hint1: "Swing across the sky moat [Q], then turn the Lower Sun Mirror so the light beam points straight up!",
        hint2: "Press [Q] at the Gold Rope Ring, walk to the Lower Sun Mirror, and press [E] until the beam points UP.",
        hint3: "1. Walk east to the Gold Rope Ring and press [Q] to swing over the moat. 2. Turn the Lower Sun Mirror [E] until the light beam shines UP.",
        target: { x: 960, y: 960, label: "Aim Lower Mirror UP [E]" },
      },
      {
        done: bridgeDone,
        obstacleId: "l6_m16_receiver",
        obstacleKind: "crystalReceiver",
        obstacleLabel: "Sky-Bridge Light Target",
        objective: "Turn the Upper Sun Mirror RIGHT [E] to hit the Light Target",
        hint1: "Bounce the light beam east from the Upper Sun Mirror straight into the Sky-Bridge Light Target!",
        hint2: "Walk north to the Upper Sun Mirror and press [E] until the beam hits the glowing Light Target.",
        hint3: "1. Walk north to the Upper Sun Mirror. 2. Press [E] to aim its beam RIGHT into the Sky-Bridge Light Target and lower the bridge!",
        target: { x: 960, y: 740, label: "Aim Upper Mirror RIGHT [E]" },
      },
      {
        done: escortDone,
        isFinale: true,
        obstacleId: "",
        obstacleKind: "escort",
        obstacleLabel: "Walk Elder Tariq to Clinic",
        objective: needPickup
          ? "Go back across the Sky Bridge to Elder Tariq [E]"
          : "Walk Elder Tariq across the Sky Bridge to the Clinic",
        hint1: needPickup
          ? "The Sky Bridge is down! Walk south over the bridge to bring Elder Tariq."
          : "Walk steadily north over the Sky Bridge — if Tariq stops, press [E] beside him.",
        hint2: needPickup
          ? "Walk south over the Sky Bridge to Elder Tariq and press [E] so he walks with you."
          : "Walk Elder Tariq north over the Sky Bridge into the safe Clinic in Main Plaza.",
        hint3: needPickup
          ? "1. Walk straight south over the lowered Sky Bridge. 2. Go to Elder Tariq and press [E] so he walks with you."
          : "1. With Elder Tariq walking behind you, cross north over the Sky Bridge. 2. Walk into the Clinic in Main Plaza.",
        target: needPickup
          ? { x: es.x, y: es.y, label: "Go to Elder Tariq [E]" }
          : { x: 1195, y: 755, label: "Walk Elder Tariq to Clinic" },
      },
    ]);
  }

  if (mId === 17) {
    const remainingIds = [
      !taskDone("l6_breaker_box") && "l6_breaker_box",
      !taskDone("l6_plaza_family") && "l6_plaza_family",
      !taskDone("l6_storm_drain") && "l6_storm_drain",
      !blockDone("l6_south_gear_block") && "l6_south_gear_block",
      !taskDone("l6_east_awning_warn") && "l6_east_awning_warn",
    ].filter(Boolean);
    const lastId = remainingIds.length === 1 ? remainingIds[0] : "";

    return finalizeGuidance(mId, [
      {
        done: taskDone("l6_breaker_box"),
        isFinale: lastId === "l6_breaker_box",
        obstacleId: lastId === "l6_breaker_box" ? "" : "l6_breaker_box",
        obstacleKind: "taskNode",
        obstacleLabel: "Power Switch",
        objective: "Turn off the Power Switch north of West Bridge [E]",
        hint1: "Electric sparks make the west puddle dangerous — NEVER step in it while power is on!",
        hint2: "Walk west toward the bridge, turn north to the Power Switch box, and press [E].",
        hint3: "1. Walk north-west in Main Plaza above West Bridge. 2. Press [E] at the Power Switch to make the puddle safe.",
        target: { x: 650, y: 610, label: "Turn Off Power [E]" },
      },
      {
        done: taskDone("l6_plaza_family"),
        isFinale: lastId === "l6_plaza_family",
        obstacleId: lastId === "l6_plaza_family" ? "" : "l6_plaza_family",
        obstacleKind: "taskNode",
        obstacleLabel: "West Shelter Family",
        objective: "Cross West Bridge and warn the West Shelter Family [E]",
        hint1: "Now that power is off, the wet wire puddle is safe to walk across.",
        hint2: "Walk west across West Bridge past the puddle and press [E] on the West Shelter Family post.",
        hint3: "1. Cross West Bridge onto West Shelter Terrace. 2. Press [E] at the shelter post.",
        target: { x: 340, y: 740, label: "Warn West Family [E]" },
      },
      {
        done: taskDone("l6_storm_drain"),
        isFinale: lastId === "l6_storm_drain",
        obstacleId: lastId === "l6_storm_drain" ? "" : "l6_storm_drain",
        obstacleKind: "taskNode",
        obstacleLabel: "Clogged Water Drain",
        objective: "Ride a Floating Sky Platform south and clear the Water Drain [E]",
        hint1: "Step onto one of the glowing Floating Sky Platforms moving over the sky moat!",
        hint2: "Ride a Floating Sky Platform south onto South Terrace and press [E] on the Clogged Water Drain.",
        hint3: "1. Step onto a Floating Sky Platform along the south edge of Main Plaza to cross the moat. 2. Press [E] on the Clogged Water Drain to dry the floor.",
        target: { x: 1580, y: 1320, label: "Clear Water Drain [E]" },
      },
      {
        done: blockDone("l6_south_gear_block"),
        isFinale: lastId === "l6_south_gear_block",
        obstacleId: lastId === "l6_south_gear_block" ? "" : "l6_south_gear_block",
        obstacleKind: "pushBlock",
        obstacleLabel: "Heavy Roof Weight",
        objective: "Push the Heavy Roof Weight east onto the mark on South Terrace",
        hint1: "The Heavy Roof Weight holds down the loose storm canopy nearby.",
        hint2: "Stand to the left of the Heavy Roof Weight just south of the drain and push it east onto its mark.",
        hint3: "1. Walk south-west from the Water Drain to the Heavy Roof Weight. 2. Push it straight right until it locks.",
        target: { x: 1500, y: 1380, label: "Push Roof Weight East" },
      },
      {
        done: taskDone("l6_east_awning_warn"),
        isFinale: lastId === "l6_east_awning_warn" || remainingIds.length <= 1,
        obstacleId: "",
        obstacleKind: "taskNode",
        obstacleLabel: "East Terrace Alert",
        objective: "Ride back north and ring the East Terrace Alert [E]",
        hint1: "Ride a Floating Sky Platform north into Main Plaza and cross East Bridge!",
        hint2: "Walk east across East Bridge onto East Kite Terrace and press [E] (or toss a pebble [Q]) on the alert bell.",
        hint3: "1. Ride the East Floating Sky Platform north and cross East Bridge. 2. Press [E] on the East Terrace Alert bell to finish Mission 17.",
        target: { x: 2040, y: 740, label: "Ring East Alert [E]" },
      },
    ]);
  }

  if (mId === 18) {
    const hubDone = Boolean(sceneOrSnapshot.festivalHubEntity?.triggered);
    const summitCrystalLit = receiverDone("l6_m18_receiver", "l6_m18_crystal_lit");
    return finalizeGuidance(mId, [
      {
        done: taskDone("l6_beacon_1"),
        obstacleId: "l6_beacon_1",
        obstacleKind: "taskNode",
        obstacleLabel: "West Sky Lamp",
        objective: "Light the West Sky Lamp on the Summit [E]",
        hint1: "Storm clouds flash blue rings before lightning strikes — and stone pillars block strong storm wind!",
        hint2: "Walk north-west on Summit Square and press [E] at the West Sky Lamp.",
        hint3: "1. Hide behind stone pillars in strong wind and step out of blue lightning rings. 2. Press [E] at the West Sky Lamp.",
        target: { x: 990, y: 225, label: "Light West Lamp [E]" },
      },
      {
        done: taskDone("l6_beacon_2"),
        obstacleId: "l6_beacon_2",
        obstacleKind: "taskNode",
        obstacleLabel: "East Sky Lamp",
        objective: "Light the East Sky Lamp on the Summit [E]",
        hint1: "Two more Sky Lamps need light on Summit Square.",
        hint2: "Cross east behind the stone pillars between gusts and press [E] on the East Sky Lamp.",
        hint3: "1. Hide behind stone pillars if wind blows hard, then walk to the East Sky Lamp and press [E].",
        target: { x: 1570, y: 225, label: "Light East Lamp [E]" },
      },
      {
        done: taskDone("l6_beacon_3"),
        obstacleId: "l6_beacon_3",
        obstacleKind: "taskNode",
        obstacleLabel: "North Sky Lamp",
        objective: "Light the North Sky Lamp at the top [E]",
        hint1: "The third Sky Lamp sits at the top center of Summit Square.",
        hint2: "Walk to the top center edge of the Summit and press [E] on the North Sky Lamp.",
        hint3: "1. Walk to the top center of Summit Square while stepping clear of lightning rings. 2. Press [E] on the North Sky Lamp.",
        target: { x: 1280, y: 155, label: "Light North Lamp [E]" },
      },
      {
        done: taskDone("l6_summit_bell"),
        obstacleId: "l6_summit_bell",
        obstacleKind: "taskNode",
        obstacleLabel: "Summit Bell",
        objective: "Ring the Summit Bell in the center [E]",
        hint1: "All three Sky Lamps are lit — ring the Summit Bell!",
        hint2: "Stand near the Summit Bell below the middle wheel and press [E] (or toss a pebble [Q]).",
        hint3: "1. Walk to the Summit Bell south of the center Grand Festival Wheel and press [E].",
        target: { x: 1280, y: 410, label: "Ring Summit Bell [E]" },
      },
      {
        done: summitCrystalLit || mirrorAligned("l6_m18_mirror_1"),
        obstacleId: "l6_m18_mirror_1",
        obstacleKind: "sunMirror",
        obstacleLabel: "West Summit Sun Mirror",
        objective: "Aim the West Summit Sun Mirror UP toward the North Mirror [E]",
        hint1: "Bounce the golden light beam through both Summit Sun Mirrors into the east Light Target!",
        hint2: "Walk to the West Summit Sun Mirror south-west of the wheel and press [E] until its beam shines UP.",
        hint3: "1. Walk to the West Summit Sun Mirror below the North Mirror and press [E] until the light beam points straight up.",
        target: { x: 1140, y: 360, label: "Aim West Mirror UP [E]" },
      },
      {
        done: summitCrystalLit,
        obstacleId: "l6_m18_receiver",
        obstacleKind: "crystalReceiver",
        obstacleLabel: "Summit Light Target",
        objective: "Aim the North Summit Sun Mirror RIGHT [E] into the Light Target",
        hint1: "Turn the top-left North Summit Sun Mirror so the light beam hits the Summit Light Target east!",
        hint2: "Walk to the North Summit Sun Mirror and press [E] until its beam lights up the Light Target.",
        hint3: "1. Walk up to the top-left North Summit Sun Mirror and press [E] until the beam shoots RIGHT into the Light Target.",
        target: { x: 1140, y: 180, label: "Aim North Mirror RIGHT [E]" },
      },
      {
        done: hubDone,
        isFinale: true,
        obstacleId: "",
        obstacleKind: "festivalHub",
        obstacleLabel: "Grand Festival Wheel",
        objective: fanoosActive
          ? "Press [E] at the Grand Festival Wheel to light the sky!"
          : "Turn on your Lamp [F] and press [E] at the Grand Festival Wheel!",
        hint1: "Everything is ready for the Valley Festival celebration!",
        hint2: "Stand at the center Grand Festival Wheel, turn ON your Lamp [F], and press [E].",
        hint3: "1. Walk to the big Grand Festival Wheel in the center of Summit Square. 2. Press [F] to turn ON your Lamp, then press [E] to win the game!",
        target: { x: 1280, y: 280, label: "Light Festival Wheel [F]+[E]" },
      },
    ]);
  }

  return finalizeGuidance(mId, []);
}
