import Phaser from "phaser";
import { soundFX } from "./soundEffects.js";

// Distance culling threshold for heavy updates
const ACTIVE_CULL_DIST = 1150;

export function matchesDifficultyMin(item, difficultyId = "medium") {
  if (!item?.difficultyMin) return true;
  if (item.difficultyMin === "hard") return difficultyId === "hard";
  if (item.difficultyMin === "medium") return difficultyId === "medium" || difficultyId === "hard";
  return true;
}

export function buildStealthGuards(scene, cfg) {
  scene.guardEntities = [];
  const rawGuards = (cfg.guards || []).filter((g) => {
    if (scene.freeRoamFestival && g.hideInFestival !== false && g.role !== "helpful") return false;
    if (g.missionId && g.missionId !== scene.missionId && g.role !== "helpful") return false;
    if (!matchesDifficultyMin(g, scene.difficultyId)) return false;
    return true;
  });

  for (const g of rawGuards) {
    const role = g.role || "hostile";
    const resolved = Boolean(scene.completedObjectives?.has(`guard:${g.id}`));
    const startX =
      resolved && g.moveAfterResolveX != null
        ? g.moveAfterResolveX
        : g.waypoints?.[0]?.x ?? g.x ?? g.x1 ?? 0;
    const startY =
      resolved && g.moveAfterResolveY != null
        ? g.moveAfterResolveY
        : g.waypoints?.[0]?.y ?? g.y ?? g.y1 ?? 0;
    const waypoints =
      g.waypoints?.length
        ? g.waypoints
        : g.x1 != null && g.x2 != null
        ? [
            { x: g.x1, y: g.y1 },
            { x: g.x2, y: g.y2 },
          ]
        : [{ x: startX, y: startY }];

    const sprite = scene.add.sprite(startX, startY, "guard", 0).setDepth(23);
    if (role === "helpful") {
      sprite.setTint(0xd9f5e6);
    } else if (role === "concerned") {
      sprite.setTint(0xfff0c4);
    } else if (role === "social") {
      sprite.setTint(0xd7eef5);
    }
    if (scene.anims.exists("guard_idle_down")) {
      sprite.play("guard_idle_down");
    }
    const alertBadge = scene.add
      .text(startX, startY - 34, "", {
        fontFamily: "Plus Jakarta Sans, sans-serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#FFE59E",
        backgroundColor:
          role === "helpful"
            ? "#2F7D4A"
            : role === "concerned"
            ? "#8E6319"
            : role === "social"
            ? "#2C6B75"
            : "#8A241E",
        padding: { x: 5, y: 1 },
      })
      .setOrigin(0.5, 1)
      .setDepth(76)
      .setVisible(false);

    scene.guardEntities.push({
      ...g,
      role,
      waypoints,
      x: startX,
      y: startY,
      homeX: startX,
      homeY: startY,
      avoidOffsetX: 0,
      avoidOffsetY: 0,
      sidestepHoldUntil: 0,
      sidestepSign: scene.guardEntities.length % 2 === 0 ? 1 : -1,
      wpIndex: 0,
      waitUntil: 0,
      angle: typeof g.angle === "number" ? g.angle : 0,
      speed: g.speed || (role === "hostile" ? 84 : 52),
      chaseSpeed: g.chaseSpeed || 138,
      visionRange: g.visionRange || 195,
      visionHalfAngle: ((g.fovDeg || g.visionAngle || 66) * Math.PI) / 360,
      state: "patrol", // patrol | suspicious | investigate | alert | chase | return
      suspicion: 0,
      resolved,
      lastWarnAt: 0,
      investigatePos: null,
      investigateUntil: 0,
      strikeCooldownUntil: 0,
      facingDir: "down",
      sprite,
      alertBadge,
    });
  }
}

export function notifyGuardsOfNoise(scene, nx, ny, radius = 260) {
  if (!scene.guardEntities?.length) return false;
  const now = scene.time?.now || 0;
  let alerted = false;
  for (const g of scene.guardEntities) {
    if (g.role === "helpful" || g.role === "concerned" || g.role === "social") continue;
    if (g.state === "chase") continue;
    const dist = Phaser.Math.Distance.Between(g.x, g.y, nx, ny);
    if (dist <= radius) {
      g.investigatePos = { x: nx, y: ny };
      g.investigateUntil = now + 4200;
      if (g.state !== "alert") {
        g.state = "investigate";
        g.suspicion = Math.max(g.suspicion, 0.45);
      }
      alerted = true;
    }
  }
  return alerted;
}

export function updateStealthGuards(scene, dt, isSneak) {
  if (!scene.visionGfx) return;
  scene.visionGfx.clear();
  if (!scene.guardEntities?.length || !scene.player || scene.hasFailed || scene.isFinishing) return;

  const now = scene.time?.now || 0;
  const px = scene.player.x;
  const py = scene.player.y;
  const diff = scene.diff || {};
  const diffSpeed = diff.guardSpeed ?? (scene.difficultyId === "easy" ? 0.8 : scene.difficultyId === "hard" ? 1.24 : 1.0);
  const detectMult = diff.guardDetect ?? (scene.difficultyId === "easy" ? 0.75 : scene.difficultyId === "hard" ? 1.32 : 1.0);
  const pauseMult = diff.guardPauseMult ?? 1.0;

  // Determine whether Burka Avenger is concealed inside a cover spot (bush/curtain)
  let inCover = false;
  for (const cs of scene.coverSpots || []) {
    if (Phaser.Math.Distance.Between(px, py, cs.x, cs.y) <= (cs.radius || 38)) {
      inCover = true;
      break;
    }
  }
  scene.isHiding = inCover && !scene.fanoosActive && !scene.ridingBicycle;

  let anySuspicious = false;
  let anyAlert = false;

  for (const g of scene.guardEntities) {
    const distToPlayer = Phaser.Math.Distance.Between(g.x, g.y, px, py);

    // 1. HELPFUL WATCH GUARD (Friendly helper — shares info/advice, never chases or hurts!)
    if (g.role === "helpful") {
      if (distToPlayer > ACTIVE_CULL_DIST) {
        g.alertBadge.setVisible(false);
        continue;
      }
      const angToP = Phaser.Math.Angle.Between(g.x, g.y, px, py);
      let isWalking = false;
      if (distToPlayer <= 105) {
        g.angle = Phaser.Math.Angle.RotateTo(g.angle, angToP, dt * 6);
        g.alertBadge.setText("Talk [E]").setBackgroundColor("#2F7D4A").setPosition(g.x, g.y - 32).setVisible(true);
      } else {
        g.alertBadge.setVisible(false);
        if (g.waypoints?.length > 1 && now >= g.waitUntil) {
          const wp = g.waypoints[g.wpIndex];
          const dWp = Phaser.Math.Distance.Between(g.x, g.y, wp.x, wp.y);
          if (dWp <= 10) {
            g.wpIndex = (g.wpIndex + 1) % g.waypoints.length;
            g.waitUntil = now + (g.pauseMs ?? 1400);
          } else {
            const tAng = Phaser.Math.Angle.Between(g.x, g.y, wp.x, wp.y);
            g.angle = Phaser.Math.Angle.RotateTo(g.angle, tAng, dt * 5);
            const step = Math.min(g.speed * dt, dWp);
            g.x += Math.cos(tAng) * step;
            g.y += Math.sin(tAng) * step;
            isWalking = step > 0.3;
          }
        }
      }
      g.sprite.setPosition(g.x, g.y);
      const cosA = Math.cos(g.angle);
      const sinA = Math.sin(g.angle);
      g.facingDir = Math.abs(cosA) >= Math.abs(sinA) ? (cosA >= 0 ? "right" : "left") : sinA >= 0 ? "down" : "up";
      const animDir = g.facingDir === "left" || g.facingDir === "right" ? "side" : g.facingDir;
      g.sprite.setFlipX(g.facingDir === "left");
      const animKey = isWalking ? `guard_walk_${animDir}` : `guard_idle_${animDir}`;
      if (scene.anims.exists(animKey)) g.sprite.play(animKey, true);
      scene.visionGfx.lineStyle(1.6, 0x8fb7a6, 0.45);
      scene.visionGfx.strokeCircle(g.x, g.y + 8, 24);
      continue;
    }

    // 2. CONCERNED / SAFETY GUARD OR SOCIAL COMMUNITY CHARACTER (0 HP damage — never chases or hurts!)
    if (g.role === "concerned" || g.role === "social") {
      const isSocial = g.role === "social";
      if (!g.resolved) {
        if (g.autoResolveWhenTaskDone && scene.completedObjectives?.has(g.autoResolveWhenTaskDone)) {
          g.resolved = true;
          g.sprite.setTint(0xd9f5e6);
          if (g.moveAfterResolveX != null && g.moveAfterResolveY != null) {
            g.homeX = g.moveAfterResolveX;
            g.homeY = g.moveAfterResolveY;
          }
        } else if (g.autoResolveOnItem && g.requiresItem && scene.collectedMissionItems?.has(g.requiresItem)) {
          g.resolved = true;
          g.sprite.setTint(0xd9f5e6);
          if (g.moveAfterResolveX != null && g.moveAfterResolveY != null) {
            g.homeX = g.moveAfterResolveX;
            g.homeY = g.moveAfterResolveY;
          }
        }
      } else {
        g.sprite.setTint(0xd9f5e6);
      }

      const baseTargetX = g.resolved && g.moveAfterResolveX != null ? g.moveAfterResolveX : g.homeX;
      const baseTargetY = g.resolved && g.moveAfterResolveY != null ? g.moveAfterResolveY : g.homeY;
      const targetX = baseTargetX + (g.avoidOffsetX || 0);
      const targetY = baseTargetY + (g.avoidOffsetY || 0);
      const dHome = Phaser.Math.Distance.Between(g.x, g.y, targetX, targetY);
      let isWalking = false;
      if (dHome > 6) {
        const ang = Phaser.Math.Angle.Between(g.x, g.y, targetX, targetY);
        g.angle = Phaser.Math.Angle.RotateTo(g.angle, ang, dt * 6);
        const step = Math.min(72 * dt, dHome);
        g.x += Math.cos(ang) * step;
        g.y += Math.sin(ang) * step;
        isWalking = step > 0.3;
      } else if (
        !g.resolved &&
        g.waypoints?.length > 1 &&
        now >= g.waitUntil &&
        distToPlayer > 125
      ) {
        const wp = g.waypoints[g.wpIndex];
        const dWp = Phaser.Math.Distance.Between(g.x, g.y, wp.x, wp.y);
        if (dWp <= 10) {
          g.wpIndex = (g.wpIndex + 1) % g.waypoints.length;
          g.waitUntil = now + (g.pauseMs ?? 1500);
        } else {
          const tAng = Phaser.Math.Angle.Between(g.x, g.y, wp.x, wp.y);
          g.angle = Phaser.Math.Angle.RotateTo(g.angle, tAng, dt * 5);
          const step = Math.min((g.speed || 46) * dt, dWp);
          g.x += Math.cos(tAng) * step;
          g.y += Math.sin(tAng) * step;
          isWalking = step > 0.3;
        }
      } else if (distToPlayer <= 165) {
        g.angle = Phaser.Math.Angle.RotateTo(g.angle, Phaser.Math.Angle.Between(g.x, g.y, px, py), dt * 5);
      }
      g.sprite.setPosition(g.x, g.y);

      const cosA = Math.cos(g.angle);
      const sinA = Math.sin(g.angle);
      g.facingDir = Math.abs(cosA) >= Math.abs(sinA) ? (cosA >= 0 ? "right" : "left") : sinA >= 0 ? "down" : "up";
      const animDir = g.facingDir === "left" || g.facingDir === "right" ? "side" : g.facingDir;
      g.sprite.setFlipX(g.facingDir === "left");
      const animKey = isWalking ? `guard_walk_${animDir}` : `guard_idle_${animDir}`;
      if (scene.anims.exists(animKey)) g.sprite.play(animKey, true);

      if (!g.resolved) {
        const ringColor = isSocial ? 0x5fb4c4 : 0xe8b45b;
        const badgeColor = isSocial ? "#2C6B75" : "#8E6319";
        const badgeLabel = isSocial ? "Talk [E]" : "Hold [E]";
        scene.visionGfx.fillStyle(ringColor, 0.14);
        scene.visionGfx.fillCircle(g.x, g.y + 6, g.blockRadius || 50);
        scene.visionGfx.lineStyle(1.8, ringColor, 0.55);
        scene.visionGfx.strokeCircle(g.x, g.y + 6, g.blockRadius || 50);
        if (distToPlayer <= 125) {
          g.alertBadge.setText(badgeLabel).setBackgroundColor(badgeColor).setPosition(g.x, g.y - 32).setVisible(true);
        } else {
          g.alertBadge.setVisible(false);
        }

        // Optional soft safety/social check (0 HP damage — never hurts player)
        if (!g.noBlock && (g.blockZone || g.blockRadius)) {
          const bz = g.blockZone;
          const inBlockZone = bz
            ? px >= bz.x && px <= bz.x + bz.w && py >= bz.y && py <= bz.y + bz.h
            : distToPlayer <= (g.blockRadius || 42);
          if (inBlockZone) {
            if (g.pushBackDir === "left") scene.player.x = (bz ? bz.x - 14 : g.x - (g.blockRadius || 46));
            else if (g.pushBackDir === "right") scene.player.x = (bz ? bz.x + bz.w + 14 : g.x + (g.blockRadius || 46));
            else if (g.pushBackDir === "up") scene.player.y = (bz ? bz.y - 14 : g.y - (g.blockRadius || 46));
            else if (g.pushBackDir === "down") scene.player.y = (bz ? bz.y + bz.h + 14 : g.y + (g.blockRadius || 46));
            else {
              const away = Phaser.Math.Angle.Between(g.x, g.y, px, py);
              const pushDist = (g.blockRadius || 44) + 6;
              scene.player.x = g.x + Math.cos(away) * pushDist;
              scene.player.y = g.y + Math.sin(away) * pushDist;
            }
            if (now - (g.lastWarnAt || 0) >= 3500) {
              g.lastWarnAt = now;
              scene.interactWithGuard?.(g);
            }
          }
        }
      } else {
        scene.visionGfx.lineStyle(1.4, 0x8fb7a6, 0.4);
        scene.visionGfx.strokeCircle(g.x, g.y + 8, 24);
        if (distToPlayer <= 95) {
          g.alertBadge.setText("Friendly [E]").setBackgroundColor("#2F7D4A").setPosition(g.x, g.y - 32).setVisible(true);
        } else {
          g.alertBadge.setVisible(false);
        }
      }
      continue;
    }

    // 3. HOSTILE / WRONGDOER GUARD (Stealth AI only for illegal poachers/loggers/smugglers/looters)
    if (distToPlayer > ACTIVE_CULL_DIST && g.state === "patrol") {
      g.alertBadge.setVisible(false);
      continue;
    }

    // Lamp increases visibility sharply in dark yards/coves; sneaky movement lowers noise radius
    const fanoosMultVal = diff.fanoosExposeMult ?? 1.38;
    const footMultVal = diff.footNoiseMult ?? 1.0;
    const lightBoost = scene.fanoosActive ? fanoosMultVal : 1.0;
    const effRange = g.visionRange * lightBoost * (scene.isHiding ? 0.28 : 1.0);
    const footNoiseRadius = (isSneak ? 34 : scene.ridingBicycle ? 125 : 84) * footMultVal;

    const angToPlayer = Phaser.Math.Angle.Between(g.x, g.y, px, py);
    const angDiff = Math.abs(Phaser.Math.Angle.Wrap(angToPlayer - g.angle));
    const inCone = distToPlayer <= effRange && angDiff <= g.visionHalfAngle;
    const heardStep = distToPlayer <= footNoiseRadius && !scene.isHiding;
    const clearLOS = (inCone || heardStep) && scene.hasLineOfSight(g.x, g.y, px, py);
    const canSeePlayer = clearLOS && (inCone || distToPlayer <= 42) && (!scene.isHiding || distToPlayer <= 40 || g.state === "chase");

    if (canSeePlayer) {
      const distFactor = Math.max(0.45, 1.35 - distToPlayer / Math.max(100, effRange));
      const fanoosMult = scene.fanoosActive ? 1.55 : 1.0;
      g.suspicion = Math.min(1, g.suspicion + dt * 1.45 * distFactor * detectMult * fanoosMult);
      g.investigatePos = { x: px, y: py };
      g.investigateUntil = now + 3800;

      if (g.suspicion >= 1) {
        if (g.state !== "chase" && g.state !== "alert") {
          soundFX.playAlertSting();
        }
        g.state = "chase";
      } else if (g.suspicion >= 0.28 && g.state !== "chase") {
        g.state = "suspicious";
      }
    } else if (heardStep && clearLOS) {
      g.suspicion = Math.min(0.85, g.suspicion + dt * 0.9 * detectMult);
      g.investigatePos = { x: px, y: py };
      g.investigateUntil = now + 3200;
      if (g.state === "patrol") g.state = "investigate";
    } else {
      g.suspicion = Math.max(0, g.suspicion - dt * 0.42);
      if (g.state === "chase" && (now > g.investigateUntil || distToPlayer > g.visionRange * 2.1)) {
        g.state = "investigate";
        g.investigateUntil = now + 2600;
      } else if (g.state === "investigate" && now > g.investigateUntil) {
        g.state = "return";
      } else if (g.state === "suspicious" && g.suspicion <= 0.05) {
        g.state = "patrol";
      }
    }

    // Movement per state
    let moveTarget = null;
    let moveSpeed = g.speed * diffSpeed;

    if (g.state === "chase") {
      anyAlert = true;
      moveTarget = { x: px, y: py };
      moveSpeed = g.chaseSpeed * diffSpeed;
      if (distToPlayer <= 34 && now >= g.strikeCooldownUntil && !scene.isDashing) {
        g.strikeCooldownUntil = now + 2200;
        scene.takeDamage(
          1,
          g.catchMsg || "Caught! Hide in bushes [Shift] or toss a pebble [Q].",
          g.x,
          g.y,
          { knockbackSpeed: 260 }
        );
      }
    } else if (g.state === "suspicious") {
      anySuspicious = true;
      g.angle = Phaser.Math.Angle.RotateTo(g.angle, angToPlayer, dt * 4.2);
    } else if (g.state === "investigate" && g.investigatePos) {
      anySuspicious = true;
      const dInv = Phaser.Math.Distance.Between(g.x, g.y, g.investigatePos.x, g.investigatePos.y);
      if (dInv > 16) {
        moveTarget = g.investigatePos;
        moveSpeed = g.speed * 1.08 * diffSpeed;
      } else {
        g.angle += Math.sin(now * 0.004) * dt * 1.8;
      }
    } else if (g.state === "return") {
      const wp = g.waypoints?.[g.wpIndex] || { x: g.homeX, y: g.homeY };
      if (Phaser.Math.Distance.Between(g.x, g.y, wp.x, wp.y) <= 14) {
        g.state = "patrol";
      } else {
        moveTarget = wp;
      }
    } else if (g.waypoints?.length > 1) {
      if (now >= g.waitUntil) {
        const wp = g.waypoints[g.wpIndex];
        const dWp = Phaser.Math.Distance.Between(g.x, g.y, wp.x, wp.y);
        if (dWp <= 10) {
          g.wpIndex = (g.wpIndex + 1) % g.waypoints.length;
          g.waitUntil = now + Math.round((g.pauseMs ?? 900) * pauseMult);
        } else {
          moveTarget = wp;
        }
      }
    } else if (g.lookSweep) {
      g.angle = (g.baseAngle || 0) + Math.sin(now * 0.0014) * (g.lookSweep || 0.7);
    }

    let isWalking = false;
    if (moveTarget) {
      const targetAng = Phaser.Math.Angle.Between(g.x, g.y, moveTarget.x, moveTarget.y);
      g.angle = Phaser.Math.Angle.RotateTo(g.angle, targetAng, dt * 6.5);
      const step = Math.min(moveSpeed * dt, Phaser.Math.Distance.Between(g.x, g.y, moveTarget.x, moveTarget.y));
      g.x += Math.cos(targetAng) * step;
      g.y += Math.sin(targetAng) * step;
      isWalking = step > 0.4;
    }

    g.sprite.setPosition(g.x, g.y);

    // Facing & Sprite Animation
    const cosA = Math.cos(g.angle);
    const sinA = Math.sin(g.angle);
    if (Math.abs(cosA) >= Math.abs(sinA)) {
      g.facingDir = cosA >= 0 ? "right" : "left";
    } else {
      g.facingDir = sinA >= 0 ? "down" : "up";
    }
    const animDir = g.facingDir === "left" || g.facingDir === "right" ? "side" : g.facingDir;
    g.sprite.setFlipX(g.facingDir === "left");
    const animKey =
      g.state === "chase" || g.state === "alert"
        ? `guard_alert_${animDir}`
        : isWalking
        ? `guard_walk_${animDir}`
        : `guard_idle_${animDir}`;
    if (scene.anims.exists(animKey)) {
      g.sprite.play(animKey, true);
    }

    // Alert badge
    if (g.state === "chase") {
      g.alertBadge.setText("!").setBackgroundColor("#B52B25").setPosition(g.x, g.y - 32).setVisible(true);
    } else if (g.state === "suspicious" || g.state === "investigate") {
      g.alertBadge.setText("?").setBackgroundColor("#B8791B").setPosition(g.x, g.y - 32).setVisible(true);
    } else {
      g.alertBadge.setVisible(false);
    }

    // Vision Cone Polygon clipped softly by LOS rays
    const coneColor =
      g.state === "chase" ? 0xe5483b : g.state === "suspicious" || g.state === "investigate" ? 0xf2a93b : 0xffe59e;
    const coneAlpha = g.state === "chase" ? 0.34 : 0.22;
    const rays = 9;
    const pts = [{ x: g.x, y: g.y }];
    const coneLen = g.visionRange * lightBoost;
    for (let i = 0; i <= rays; i += 1) {
      const a = g.angle - g.visionHalfAngle + (2 * g.visionHalfAngle * i) / rays;
      let rLen = coneLen;
      const ex = g.x + Math.cos(a) * coneLen;
      const ey = g.y + Math.sin(a) * coneLen;
      if (!scene.hasLineOfSight(g.x, g.y, ex, ey)) {
        // Binary search step along ray for clean obstacle clipping
        let lo = 24;
        let hi = coneLen;
        for (let iter = 0; iter < 5; iter += 1) {
          const mid = (lo + hi) * 0.5;
          if (scene.hasLineOfSight(g.x, g.y, g.x + Math.cos(a) * mid, g.y + Math.sin(a) * mid)) {
            lo = mid;
          } else {
            hi = mid;
          }
        }
        rLen = lo;
      }
      pts.push({ x: g.x + Math.cos(a) * rLen, y: g.y + Math.sin(a) * rLen });
    }
    scene.visionGfx.fillStyle(coneColor, coneAlpha);
    scene.visionGfx.fillPoints(pts, true);
    scene.visionGfx.lineStyle(1.4, coneColor, coneAlpha + 0.22);
    scene.visionGfx.strokePoints(pts, true);
  }

  // Subtle adaptive music tension shift during active stealth chases
  if (anyAlert && soundFX.musicState !== "alert" && !scene.isFinishing) {
    soundFX.setMusicState("alert");
  } else if (!anyAlert && anySuspicious && soundFX.musicState === "exploration") {
    soundFX.setMusicState("suspicious");
  } else if (!anyAlert && !anySuspicious && (soundFX.musicState === "alert" || soundFX.musicState === "suspicious")) {
    soundFX.setMusicState(scene.ridingBicycle ? "bicycle" : "exploration");
  }
}

// -----------------------------------------------------------------------------
// STAGE D: ENVIRONMENTAL SURVIVAL HAZARDS & ESCORT FRAMEWORK
// -----------------------------------------------------------------------------

export function buildSurvivalHazards(scene, cfg) {
  scene.hazardGfx = scene.add.graphics().setDepth(15);
  scene.hazardOverlayGfx = scene.add.graphics().setDepth(54);

  const isHazardActiveForMission = (item) => {
    if (scene.freeRoamFestival && item?.hideInFestival !== false) return false;
    if (item?.stopWhenMissionDone && scene.completedMissions.has(item.stopWhenMissionDone)) return false;
    if (item?.missionId && item.missionId !== scene.missionId) return false;
    if (!matchesDifficultyMin(item, scene.difficultyId)) return false;
    return true;
  };

  // 1. Directional Flood / Canal Water Channels (always rendered visibly!)
  scene.currentZones = (cfg.currentZones || [])
    .filter((cz) => isHazardActiveForMission(cz))
    .map((cz) => ({
      ...cz,
      phase: Math.random() * Math.PI * 2,
      drainProgress: cz.startWhenTaskDone && !scene.completedObjectives?.has(cz.startWhenTaskDone) ? 0 : 1,
      surgeFactor: 1,
      splashCooldownUntil: 0,
    }));

  // 2. Drifting River Logs & Moving Giant Lily Pads (carry player smoothly across water)
  scene.driftingLogEntities = (cfg.driftingLogs || [])
    .filter((dl) => !dl.missionId || dl.missionId === scene.missionId || scene.freeRoamFestival)
    .map((dl) => {
      const texKey = dl.texture || "drifting_log";
      const sprite = scene.add
        .image(dl.x1, dl.y1, scene.resolveTexture(texKey, "tile_wood_pier"))
        .setDepth(6);
      return {
        ...dl,
        x: dl.x1,
        y: dl.y1,
        prevX: dl.x1,
        prevY: dl.y1,
        progress: dl.startProgress || 0,
        dir: 1,
        sprite,
      };
    });

  // 3. Moving Bazaar Traffic (Auto-Rickshaws & Handcarts) + Friendly Walking Market Pedestrians
  scene.trafficEntities = (cfg.trafficHazards || [])
    .filter((th) => isHazardActiveForMission(th))
    .map((th) => {
      const texKey = th.texture || (th.kind === "rickshaw" ? "pak_rickshaw" : "market_cart");
      const sprite = scene.add
        .image(th.x1, th.y1, scene.resolveTexture(texKey, "crate"))
        .setDepth(22);
      const badge = scene.add
        .text(th.x1, th.y1 - 30, th.kind === "rickshaw" ? "Beep!" : "Cart!", {
          fontFamily: "Plus Jakarta Sans, sans-serif",
          fontSize: "10px",
          fontStyle: "bold",
          color: "#FFE59E",
          backgroundColor: "#8A241E",
          padding: { x: 4, y: 1 },
        })
        .setOrigin(0.5, 1)
        .setDepth(75)
        .setVisible(false);
      return {
        ...th,
        x: th.x1,
        y: th.y1,
        progress: th.startProgress || 0,
        dir: 1,
        pauseUntil: 0,
        lastHornAt: 0,
        stopped: false,
        sprite,
        badge,
      };
    });

  // Friendly Market Pedestrians (0 damage — brings bazaar lanes to life!)
  scene.marketPedestrians = (cfg.marketPedestrians || [])
    .filter((mp) => !mp.missionId || mp.missionId === scene.missionId || scene.freeRoamFestival)
    .map((mp, idx) => {
      const texChoices = ["npc_citizen", "npc_salma", "npc_farhan", "npc_child"];
      const tex = scene.resolveTexture(mp.texture || texChoices[idx % texChoices.length], "npc_citizen");
      const sprite = scene.add.sprite(mp.x1, mp.y1, tex, 0).setDepth(21);
      if (scene.anims.exists(`${tex}_idle`)) sprite.play(`${tex}_idle`);
      return {
        ...mp,
        baseX: mp.x1,
        baseY: mp.y1,
        x: mp.x1,
        y: mp.y1,
        avoidOffsetX: 0,
        avoidOffsetY: 0,
        sidestepHoldUntil: 0,
        sidestepSign: idx % 2 === 0 ? 1 : -1,
        progress: mp.startProgress ?? (idx * 0.23) % 1,
        dir: 1,
        pauseUntil: 0,
        sprite,
      };
    });

  // 4. Snare / Bear Traps
  scene.snareTrapEntities = (cfg.snareTraps || [])
    .filter((st) => isHazardActiveForMission(st))
    .map((st) => {
      const disarmed = Boolean(scene.completedObjectives?.has(`trap:${st.id}`));
      const sprite = scene.add
        .image(
          st.x,
          st.y,
          disarmed
            ? scene.resolveTexture("snare_trap_disarmed", "crate")
            : scene.resolveTexture("snare_trap", "switch_dial_moon")
        )
        .setDepth(11)
        .setAlpha(disarmed ? 0.7 : 1);
      return {
        ...st,
        disarmed,
        sprung: false,
        sprite,
      };
    });

  // 5. Wild Boar Encounters
  scene.boarEntities = (cfg.boars || [])
    .filter((b) => isHazardActiveForMission(b))
    .map((b) => {
      const distracted = Boolean(scene.completedObjectives?.has(`boar:${b.id}`));
      const startX = distracted && b.baitX != null ? b.baitX : b.x;
      const startY = distracted && b.baitY != null ? b.baitY : b.y;
      const sprite = scene.add
        .image(startX, startY, scene.resolveTexture("wild_boar", "critter_goat"))
        .setDepth(22);
      return {
        ...b,
        homeX: b.x,
        homeY: b.y,
        x: startX,
        y: startY,
        state: distracted ? "distracted" : "calm", // calm | pawing | charging | stunned | distracted
        stateUntil: 0,
        chargeAngle: 0,
        distracted,
        sprite,
      };
    });

  // 6. Smoke Zones + Brushfire Perimeter Glow
  scene.smokeZoneEntities = (cfg.smokeZones || [])
    .filter((sz) => isHazardActiveForMission(sz))
    .map((sz) => ({ ...sz }));
  scene.firePerimeterSprites = (cfg.fireEmbers || [])
    .filter((fe) => isHazardActiveForMission(fe))
    .map((fe) => {
      const sp = scene.add
        .image(fe.x, fe.y, scene.resolveTexture("fire_ember_node", "checkpoint_brazier"))
        .setDepth(18);
      scene.tweens.add({
        targets: sp,
        scale: 1.12,
        alpha: 0.85,
        duration: 520,
        yoyo: true,
        repeat: -1,
      });
      return sp;
    });

  // Gauges (only surfaced in HUD when active mission uses them)
  const coldActive =
    !scene.freeRoamFestival &&
    cfg.coldRate > 0 &&
    (!Array.isArray(cfg.coldMissions) || cfg.coldMissions.includes(scene.missionId));
  scene.usesAirGauge = Boolean(scene.smokeZoneEntities.length);
  scene.usesWarmthGauge = Boolean(coldActive);
  scene.airLevel = 100;
  scene.warmthLevel = 100;
  scene.lastAirDamageAt = 0;
  scene.lastWarmthDamageAt = 0;
  scene.lastCoughSoundAt = 0;

  // 7. Thin Cracked Ice Traps
  scene.thinIceEntities = (cfg.thinIcePatches || [])
    .filter((ti) => isHazardActiveForMission(ti))
    .map((ti) => {
      const sprite = scene.add
        .image(ti.x, ti.y, scene.resolveTexture("thin_ice_slab", "tile_ice_patch"))
        .setDisplaySize(ti.w || 64, ti.h || 64)
        .setDepth(7);
      return {
        ...ti,
        w: ti.w || 64,
        h: ti.h || 64,
        state: "solid", // solid | cracking | broken
        stateUntil: 0,
        sprite,
      };
    });

  // 8. Warmth Shelter Hearths
  scene.warmthZones = (cfg.warmthZones || []).map((wz) => {
    if (wz.showHearth) {
      scene.add
        .image(wz.x, wz.y, scene.resolveTexture("campfire_hearth", "checkpoint_brazier"))
        .setDepth(13);
    }
    return { ...wz };
  });

  // 9. Electrified Puddles
  scene.electricPuddleEntities = (cfg.electricPuddles || [])
    .filter((ep) => isHazardActiveForMission(ep))
    .map((ep) => {
      const sprite = scene.add
        .image(ep.x, ep.y, scene.resolveTexture("electric_puddle", "tile_water"))
        .setDisplaySize(ep.w || 74, ep.h || 54)
        .setDepth(9);
      return {
        ...ep,
        w: ep.w || 74,
        h: ep.h || 54,
        live: true,
        sprite,
      };
    });

  // 10. Storm Lightning Spawners (Never spawn mysterious empty-sky debris rocks!)
  scene.telegraphSpawners = (cfg.telegraphStrikes || [])
    .filter((ts) => ts.kind === "lightning" && isHazardActiveForMission(ts))
    .map((ts) => ({
      ...ts,
      nextSpawnAt: (ts.initialDelayMs || 1400) + Math.random() * 900,
    }));
  scene.activeStrikes = [];

  // 11. Periodic Crosswind Gusts & Dynamic Wind Directions (Region 2 Kite Hills + Mountain Ridges)
  const windEnabled =
    Boolean(cfg.windGust) &&
    !scene.freeRoamFestival &&
    (!Array.isArray(cfg.windGust.missions) || cfg.windGust.missions.includes(scene.missionId));
  scene.windGustConfig = windEnabled ? cfg.windGust : null;
  const windStrengthMult = scene.diff?.windStrengthMult ?? 1.0;
  const initWindDir = Array.isArray(cfg.windGust?.directions) && cfg.windGust.directions.length
    ? cfg.windGust.directions[0]
    : {
        dirX: scene.windGustConfig?.dirX ?? -1,
        dirY: scene.windGustConfig?.dirY ?? 0.25,
        label: scene.windGustConfig?.label || "West Wind",
      };
  scene.windGustState = {
    phase: cfg.windGust?.alwaysBlowing ? "blowing" : "calm", // calm | warning | blowing
    nextTransitionAt: 3600,
    dirIndex: 0,
    nextShiftAt: cfg.windGust?.shiftIntervalMs || 9500,
    shiftWarning: false,
    pendingDirLabel: "",
    dirX: initWindDir.dirX,
    dirY: initWindDir.dirY,
    label: initWindDir.label || "Breeze",
    strength: (scene.windGustConfig?.strength ?? 215) * windStrengthMult,
  };
  scene.windShelters = cfg.windShelters || [];

  // 12. Beach Floodlights & Sea Turtle Hatchling Nests (M11)
  scene.floodlightEntities = (cfg.floodlights || [])
    .filter((fl) => isHazardActiveForMission(fl))
    .map((fl) => {
      const isOff = Boolean(fl.taskId && scene.completedObjectives?.has(fl.taskId));
      const sprite = scene.add
        .image(fl.x, fl.y, scene.resolveTexture("floodlight_tower", "lit_lamp_post"))
        .setDepth(19);
      if (isOff) sprite.setTint(0x708090);
      return { ...fl, on: !isOff, sprite };
    });
  const m11HatchlingsDone = Boolean(scene.completedObjectives?.has("hatchlings:m11"));
  scene.hatchlingEntities = (cfg.hatchlings || [])
    .filter((ht) => isHazardActiveForMission(ht))
    .map((ht) => {
      const sprite = scene.add
        .image(ht.x, ht.y, scene.resolveTexture("turtle_hatchling", "critter_tortoise"))
        .setDepth(16)
        .setVisible(!m11HatchlingsDone);
      return {
        ...ht,
        x: ht.x,
        y: ht.y,
        reachedSea: m11HatchlingsDone,
        confused: false,
        sprite,
      };
    });

  // 13. Interactive Escort NPC (M16)
  scene.escortEntity = null;
  if (cfg.escortNpc && isHazardActiveForMission(cfg.escortNpc)) {
    const en = cfg.escortNpc;
    const reachedGoal = Boolean(scene.completedObjectives?.has(en.goalObjectiveId || "m16_escort_safe"));
    const startX = reachedGoal && en.goalX != null ? en.goalX : en.x;
    const startY = reachedGoal && en.goalY != null ? en.goalY : en.y;
    const tex = scene.resolveTexture(en.texture || "npc_elder", "npc_elder");
    const sprite = scene.add.sprite(startX, startY, tex, 0).setDepth(21);
    if (scene.anims.exists(`${tex}_idle`)) sprite.play(`${tex}_idle`);
    const badge = scene.add
      .text(startX, startY - 34, reachedGoal ? "Safe!" : "Following", {
        fontFamily: "Plus Jakarta Sans, sans-serif",
        fontSize: "10px",
        fontStyle: "bold",
        color: "#FFE59E",
        backgroundColor: reachedGoal ? "#2F7D4A" : "#141E30",
        padding: { x: 5, y: 2 },
      })
      .setOrigin(0.5, 1)
      .setDepth(75);
    scene.escortEntity = {
      ...en,
      x: startX,
      y: startY,
      following: !reachedGoal,
      reachedGoal,
      panicUntil: 0,
      sprite,
      badge,
    };
  }
}

export function isOnDriftingLog(scene, px, py) {
  return (scene.driftingLogEntities || []).some(
    (dl) => Math.abs(px - dl.x) <= 48 && Math.abs(py - dl.y) <= 26
  );
}

export function isPlayerShelteredFromWind(scene) {
  if (!scene.player) return false;
  if (scene.insideBuilding) return true;
  const px = scene.player.x;
  const py = scene.player.y;
  return (scene.windShelters || []).some(
    (ws) => Phaser.Math.Distance.Between(px, py, ws.x, ws.y) <= (ws.radius || 52)
  );
}

export function updateSurvivalHazards(scene, dt) {
  if (!scene.hazardGfx || !scene.player || scene.hasFailed || scene.isFinishing) return;
  const now = scene.time?.now || 0;
  const px = scene.player.x;
  const py = scene.player.y;
  const diff = scene.diff || {};
  const spdMult = diff.hazardSpeed || 1.0;
  const gfx = scene.hazardGfx;
  const ogfx = scene.hazardOverlayGfx;
  gfx.clear();
  ogfx.clear();

  // 0. Directional Flood / Canal Water Channels (visible stone walls, moving current & gate control)
  for (const cz of scene.currentZones || []) {
    const startedOk = !cz.startWhenTaskDone || Boolean(scene.completedObjectives?.has(cz.startWhenTaskDone));
    const isStopped = Boolean(
      !startedOk ||
        (cz.stopWhenTaskDone && scene.completedObjectives?.has(cz.stopWhenTaskDone)) ||
        (cz.stopWhenMissionDone && scene.completedMissions?.has(cz.stopWhenMissionDone)) ||
        scene.freeRoamFestival
    );
    cz.drainProgress = Phaser.Math.Linear(
      cz.drainProgress ?? (startedOk ? 1 : 0),
      isStopped ? 0 : 1,
      Math.min(1, dt * 3.8)
    );
    const dp = cz.drainProgress;
    if (dp <= 0.02) {
      // Even when drained/closed by a canal gate, keep subtle dry stone channel walls visible so cause-and-effect is obvious!
      if (cz.drawDryBed) {
        gfx.fillStyle(0x4b463d, 0.36);
        gfx.fillRoundedRect(cz.x - 6, cz.y - 4, cz.w + 12, cz.h + 8, 10);
        gfx.lineStyle(2, 0x8a7c66, 0.45);
        gfx.strokeRoundedRect(cz.x, cz.y, cz.w, cz.h, 8);
      }
      continue;
    }

    // Gentle wave surge pulse (fair average ~1.0, visible in water shimmer)
    cz.surgeFactor = 0.88 + 0.24 * (0.5 + 0.5 * Math.sin(now * 0.0028 + cz.phase));

    // Cull offscreen rendering cheaply while still updating drainProgress
    const camView = scene.cameras?.main?.worldView;
    const vis =
      !camView ||
      (cz.x + cz.w >= camView.x - 100 &&
        cz.x <= camView.x + camView.width + 100 &&
        cz.y + cz.h >= camView.y - 100 &&
        cz.y <= camView.y + camView.height + 100);
    if (vis) {
      // Wet muddy shoreline bank & semi-transparent flowing flood body
      gfx.fillStyle(0x3a2f24, 0.34 * dp);
      gfx.fillRoundedRect(cz.x - 10, cz.y - 6, cz.w + 20, cz.h + 12, 14);
      gfx.fillStyle(0x1f6782, 0.44 * dp);
      gfx.fillRoundedRect(cz.x, cz.y, cz.w, cz.h, 10);
      gfx.fillStyle(0x3994b0, 0.24 * dp);
      gfx.fillRoundedRect(cz.x + 12, cz.y + 4, Math.max(12, cz.w - 24), cz.h - 8, 8);
      gfx.lineStyle(2, 0x8ae0f5, 0.42 * dp);
      gfx.strokeRoundedRect(cz.x + 1, cz.y + 1, Math.max(8, cz.w - 2), Math.max(8, cz.h - 2), 10);

      // Animated directional streaks & chevrons matching push velocity vector
      const ang = Math.atan2(cz.vy || 1, cz.vx || 0);
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);
      const perpX = -sinA;
      const perpY = cosA;
      const flowSpeed = Math.max(40, Math.hypot(cz.vx || 0, cz.vy || 0) * 0.72);
      const lanes = Math.max(3, Math.floor(Math.min(cz.w, cz.h) / 28));
      const isVertical = Math.abs(cz.vy || 0) >= Math.abs(cz.vx || 0);
      const span = isVertical ? cz.h : cz.w;
      const spacing = 54;
      const scroll = (now * 0.001 * flowSpeed) % spacing;

      gfx.lineStyle(2, 0xd4f6ff, (0.42 + 0.16 * (cz.surgeFactor - 0.88) * 4) * dp);
      for (let lane = 0; lane < lanes; lane += 1) {
        const laneFrac = (lane + 0.5) / lanes;
        const baseOffset = isVertical
          ? cz.x + 12 + laneFrac * Math.max(12, cz.w - 24)
          : cz.y + 12 + laneFrac * Math.max(12, cz.h - 24);
        for (let pos = scroll; pos < span - 14; pos += spacing) {
          const sx = isVertical ? baseOffset + Math.sin(now * 0.004 + lane + pos * 0.04) * 3 : cz.x + pos;
          const sy = isVertical ? cz.y + pos : baseOffset + Math.sin(now * 0.004 + lane + pos * 0.04) * 3;
          // Flow streak
          gfx.lineBetween(sx - cosA * 8, sy - sinA * 8, sx + cosA * 10, sy + sinA * 10);
          // Directional chevron arrow
          if (lane % 2 === 1) {
            const tipX = sx + cosA * 11;
            const tipY = sy + sinA * 11;
            gfx.lineBetween(tipX, tipY, tipX - cosA * 6 + perpX * 5, tipY - sinA * 6 + perpY * 5);
            gfx.lineBetween(tipX, tipY, tipX - cosA * 6 - perpX * 5, tipY - sinA * 6 - perpY * 5);
          }
        }
      }

      // Lightweight drifting leaves/twigs riding downstream
      if (!scene.lowGraphics) {
        for (let d = 0; d < 5; d += 1) {
          const frac = ((now * 0.00024 + d * 0.2 + cz.phase * 0.1) % 1 + 1) % 1;
          const dx = isVertical
            ? cz.x + 16 + ((d * 37) % Math.max(16, cz.w - 32))
            : cz.x + frac * cz.w;
          const dy = isVertical
            ? cz.y + frac * cz.h
            : cz.y + 16 + ((d * 29) % Math.max(16, cz.h - 32));
          gfx.fillStyle(d % 2 === 0 ? 0x9b764e : 0x739c58, 0.72 * dp);
          gfx.fillEllipse(dx, dy, 7, 3);
        }
      }
    }

    // Wading ripple & splash audio when player steps in active floodwater
    const inZone =
      !isStopped &&
      dp > 0.25 &&
      px >= cz.x &&
      px <= cz.x + cz.w &&
      py >= cz.y &&
      py <= cz.y + cz.h;
    if (inZone && scene.jumpZ <= 8) {
      const rPulse = 10 + ((now * 0.03) % 10);
      gfx.lineStyle(1.8, 0xe8fbff, 0.65 * dp);
      gfx.strokeEllipse(px, py + 14, rPulse * 1.6, rPulse * 0.75);
      const speedNow = Math.hypot(scene.player?.body?.velocity?.x || 0, scene.player?.body?.velocity?.y || 0);
      if (speedNow > 24 && now >= (cz.splashCooldownUntil || 0)) {
        cz.splashCooldownUntil = now + 380;
        scene.dustPuffs?.push({ x: px, y: py + 13, r: 4, alpha: 0.65, color: 0xbef0ff });
        if (!soundFX.muted && !soundFX.ambientMuted && soundFX.waterVolume > 0.02) {
          soundFX.playWaterSplashAccent?.(0.055 * soundFX.waterVolume);
        }
      }
    }
  }

  // 1. Drifting River Logs (carry player smoothly across rapids)
  for (const dl of scene.driftingLogEntities || []) {
    dl.prevX = dl.x;
    dl.prevY = dl.y;
    const len = Math.max(1, Phaser.Math.Distance.Between(dl.x1, dl.y1, dl.x2, dl.y2));
    dl.progress += (((dl.speed || 76) * spdMult) / len) * dt * dl.dir;
    if (dl.progress >= 1) {
      if (dl.loop) {
        dl.progress = 0;
      } else {
        dl.progress = 1;
        dl.dir = -1;
      }
    } else if (dl.progress <= 0) {
      dl.progress = 0;
      dl.dir = 1;
    }
    dl.x = Phaser.Math.Linear(dl.x1, dl.x2, dl.progress);
    dl.y = Phaser.Math.Linear(dl.y1, dl.y2, dl.progress);
    dl.sprite.setPosition(dl.x, dl.y);

    if (
      !scene.isGrappling &&
      Math.abs(px - dl.prevX) <= 48 &&
      Math.abs(py - dl.prevY) <= 26
    ) {
      scene.player.x += dl.x - dl.prevX;
      scene.player.y += dl.y - dl.prevY;
      scene.lastSafeDryPos = { x: scene.player.x, y: scene.player.y };
    }
  }

  // 2. Moving Bazaar Traffic (Rickshaws & Handcarts) + Friendly Pedestrians
  for (const mp of scene.marketPedestrians || []) {
    if (now >= (mp.pauseUntil || 0)) {
      const len = Math.max(1, Phaser.Math.Distance.Between(mp.x1, mp.y1, mp.x2, mp.y2));
      mp.progress += ((mp.speed || 58) / len) * dt * mp.dir;
      if (mp.progress >= 1) {
        mp.progress = 1;
        mp.dir = -1;
        mp.pauseUntil = now + 700;
      } else if (mp.progress <= 0) {
        mp.progress = 0;
        mp.dir = 1;
        mp.pauseUntil = now + 700;
      }
      mp.baseX = Phaser.Math.Linear(mp.x1, mp.x2, mp.progress);
      mp.baseY = Phaser.Math.Linear(mp.y1, mp.y2, mp.progress);
    } else if (mp.baseX == null || mp.baseY == null) {
      mp.baseX = mp.x1;
      mp.baseY = mp.y1;
    }
    mp.x = mp.baseX + (mp.avoidOffsetX || 0);
    mp.y = mp.baseY + (mp.avoidOffsetY || 0);
    mp.sprite.setPosition(mp.x, mp.y);
    mp.sprite.setFlipX((mp.dir > 0 ? mp.x2 - mp.x1 : mp.x1 - mp.x2) < 0);
  }

  for (const th of scene.trafficEntities || []) {
    if (th.stoppedByTaskId && scene.completedObjectives.has(th.stoppedByTaskId)) {
      th.stopped = true;
      th.badge?.setVisible(false);
    }
    if (!th.stopped && now >= (th.pauseUntil || 0)) {
      const len = Math.max(1, Phaser.Math.Distance.Between(th.x1, th.y1, th.x2, th.y2));
      th.progress += (((th.speed || 155) * spdMult) / len) * dt * th.dir;
      if (th.progress >= 1) {
        if (th.loop) th.progress = 0;
        else {
          th.progress = 1;
          th.dir = -1;
          th.pauseUntil = now + (th.pauseMs ?? 550);
        }
      } else if (th.progress <= 0) {
        th.progress = 0;
        th.dir = 1;
        th.pauseUntil = now + (th.pauseMs ?? 550);
      }
      th.x = Phaser.Math.Linear(th.x1, th.x2, th.progress);
      th.y = Phaser.Math.Linear(th.y1, th.y2, th.progress);
      th.sprite.setPosition(th.x, th.y);
      const facingLeft = (th.dir > 0 ? th.x2 - th.x1 : th.x1 - th.x2) < 0;
      th.sprite.setFlipX(facingLeft);
    }

    // Readable painted bazaar traffic lane border + warning beep near player
    gfx.lineStyle(th.kind === "rickshaw" ? 16 : 12, 0x3a2e25, 0.22);
    gfx.lineBetween(th.x1, th.y1, th.x2, th.y2);
    gfx.lineStyle(2, th.stopped ? 0x8ad66b : 0xe8b45b, 0.42);
    gfx.lineBetween(th.x1, th.y1, th.x2, th.y2);

    const distToTraffic = Phaser.Math.Distance.Between(px, py, th.x, th.y);
    if (!th.stopped && distToTraffic <= 125) {
      th.badge?.setPosition(th.x, th.y - 30).setVisible(true);
      if (now - (th.lastHornAt || 0) >= 2400) {
        th.lastHornAt = now;
        soundFX.playWarningPulse?.();
      }
    } else {
      th.badge?.setVisible(false);
    }

    if (!th.stopped && scene.jumpZ <= 12 && distToTraffic <= 32) {
      const dmg = scene.difficultyId === "easy" && th.gentleOnEasy ? 0 : 1;
      if (dmg > 0) {
        scene.takeDamage(
          dmg,
          th.hitMsg || "Watch the market lane! Step aside when the bell rings.",
          th.x,
          th.y,
          { knockbackSpeed: 260 }
        );
      } else {
        const away = Phaser.Math.Angle.Between(th.x, th.y, px, py);
        scene.player.x += Math.cos(away) * 32;
        scene.player.y += Math.sin(away) * 32;
        scene.showToast(th.hitMsg || "Close call! Mind the passing market traffic!");
      }
    }
  }

  // 3. Snare Traps (visible metal jaws; press [E] to disarm, or snaps and holds briefly until [SPACE])
  for (const st of scene.snareTrapEntities || []) {
    if (st.disarmed || st.sprung) continue;
    const d = Phaser.Math.Distance.Between(px, py, st.x, st.y);
    if (d <= 22 && scene.jumpZ <= 8) {
      st.sprung = true;
      st.sprite.setTexture(scene.resolveTexture("snare_trap_disarmed", "crate"));
      st.sprite.setAlpha(0.65);
      if (scene.lives > 1) {
        scene.snareHoldUntil = now + (diff.snareHoldMs ?? 1150);
      }
      scene.takeDamage(
        1,
        "Caught in a trap! Press [SPACE] to pull free! Use [E] next time to stop traps.",
        st.x,
        st.y,
        { knockbackSpeed: 80, noKnockback: scene.lives > 1 }
      );
    } else if (d < 160 && !scene.lowGraphics) {
      const glint = 0.25 + 0.25 * Math.sin(now * 0.008);
      gfx.lineStyle(1.5, 0xffe59e, glint);
      gfx.strokeCircle(st.x, st.y, 18);
    }
  }

  // 4. Wild Boar AI (readable pawing telegraph -> charge -> stun/distract)
  const boarAggroMult = diff.boarAggroMult ?? 1.0;
  const boarPawMs = diff.boarPawMs ?? (scene.difficultyId === "easy" ? 1550 : scene.difficultyId === "hard" ? 820 : 1150);
  const boarChargeMult = diff.boarChargeMult ?? spdMult;
  const boarStunMs = diff.boarStunMs ?? 1800;
  for (const b of scene.boarEntities || []) {
    if (b.distracted) continue;
    const dist = Phaser.Math.Distance.Between(px, py, b.x, b.y);
    if (dist > ACTIVE_CULL_DIST && b.state === "calm") continue;

    if (b.state === "calm") {
      b.x = b.homeX + Math.sin(now * 0.0018) * 14;
      b.sprite.setPosition(b.x, b.y);
      b.sprite.setFlipX(px < b.x);
      if (dist <= (b.aggroRadius || 185) * boarAggroMult && scene.hasLineOfSight(b.x, b.y, px, py)) {
        b.state = "pawing";
        b.chargeAngle = Phaser.Math.Angle.Between(b.x, b.y, px, py);
        b.stateUntil = now + boarPawMs;
        soundFX.playBoarSnort();
      }
    } else if (b.state === "pawing") {
      // Draw bright warning telegraph line
      gfx.lineStyle(4, 0xf28b30, 0.72);
      gfx.lineBetween(b.x, b.y, b.x + Math.cos(b.chargeAngle) * 185, b.y + Math.sin(b.chargeAngle) * 185);
      b.sprite.setPosition(b.x + (Math.random() - 0.5) * 3, b.y);
      if (now >= b.stateUntil) {
        b.state = "charging";
        b.stateUntil = now + 780;
      }
    } else if (b.state === "charging") {
      const chargeSpeed = 310 * boarChargeMult;
      b.x += Math.cos(b.chargeAngle) * chargeSpeed * dt;
      b.y += Math.sin(b.chargeAngle) * chargeSpeed * dt;
      b.sprite.setPosition(b.x, b.y);
      b.sprite.setFlipX(Math.cos(b.chargeAngle) < 0);

      if (scene.jumpZ <= 10 && Phaser.Math.Distance.Between(px, py, b.x, b.y) <= 30) {
        b.state = "stunned";
        b.stateUntil = now + boarStunMs + 200;
        scene.takeDamage(
          1,
          "Hit by a scared wild boar! Step aside when it paws, or toss a pebble [Q] to lead it away.",
          b.x,
          b.y,
          { knockbackSpeed: 300 }
        );
      } else if (now >= b.stateUntil) {
        b.state = "stunned";
        b.stateUntil = now + boarStunMs;
      }
    } else if (b.state === "stunned") {
      if (now >= b.stateUntil) {
        b.x = b.homeX;
        b.y = b.homeY;
        b.sprite.setPosition(b.x, b.y);
        b.state = "calm";
      }
    }
  }

  // 5. Thin Cracked Ice Traps (cracks -> breaks -> reforms)
  const crackMs = diff.thinIceCrackMs ?? (scene.difficultyId === "easy" ? 1150 : scene.difficultyId === "hard" ? 560 : 820);
  const reformMs = diff.thinIceReformMs ?? 5000;
  for (const ti of scene.thinIceEntities || []) {
    const inside =
      px >= ti.x - ti.w / 2 &&
      px <= ti.x + ti.w / 2 &&
      py >= ti.y - ti.h / 2 &&
      py <= ti.y + ti.h / 2;

    if (ti.state === "solid") {
      if (inside && scene.jumpZ <= 4) {
        ti.state = "cracking";
        ti.stateUntil = now + crackMs;
        soundFX.playCrackIce();
        scene.showToast("Thin ice is cracking! Step back fast!");
      }
    } else if (ti.state === "cracking") {
      gfx.lineStyle(2.5, 0xffd27a, 0.9);
      gfx.strokeRect(ti.x - ti.w / 2 + 2, ti.y - ti.h / 2 + 2, ti.w - 4, ti.h - 4);
      if (now >= ti.stateUntil) {
        ti.state = "broken";
        ti.stateUntil = now + reformMs;
        ti.sprite.setAlpha(0.22);
        if (inside && scene.jumpZ <= 4) {
          soundFX.playSplash();
          const dry = { ...scene.lastSafeDryPos };
          scene.player.setPosition(dry.x, dry.y);
          scene.takeDamage(
            1,
            "Fell through thin ice! Stay on hard snow paths.",
            ti.x,
            ti.y,
            { noKnockback: true }
          );
        }
      }
    } else if (ti.state === "broken") {
      gfx.fillStyle(0x163d5c, 0.72);
      gfx.fillRect(ti.x - ti.w / 2 + 4, ti.y - ti.h / 2 + 4, ti.w - 8, ti.h - 8);
      if (now >= ti.stateUntil) {
        ti.state = "solid";
        ti.sprite.setAlpha(1);
      }
    }
  }

  // 6. Smoke Zones & Air Gauge
  if (scene.usesAirGauge) {
    const windmillsSpinning =
      scene.levelId === 2 &&
      ["l2_m5_windmill_1", "l2_m5_windmill_2", "l2_m5_windmill_3"].every((id) =>
        scene.completedObjectives?.has(id)
      );
    let inSmoke = false;
    for (const sz of scene.smokeZoneEntities || []) {
      const baseR = sz.radius || 110;
      const effR = windmillsSpinning ? Math.round(baseR * 0.62) : baseR;
      const d = Phaser.Math.Distance.Between(px, py, sz.x, sz.y);
      if (d <= effR) {
        inSmoke = true;
      }
      if (!scene.lowGraphics) {
        ogfx.fillStyle(0x52463d, windmillsSpinning ? 0.12 : 0.28);
        ogfx.fillCircle(sz.x, sz.y, effR);
      }
    }
    if (inSmoke) {
      const drain = (diff.smokeDrain ?? 20) * (windmillsSpinning ? 0.45 : 1) * dt;
      scene.airLevel = Math.max(0, scene.airLevel - drain);
      if (scene.airLevel < 35 && now - scene.lastCoughSoundAt > 2400) {
        scene.lastCoughSoundAt = now;
        soundFX.playCough();
      }
      if (scene.airLevel <= 0 && now - scene.lastAirDamageAt >= 2100) {
        scene.lastAirDamageAt = now;
        scene.takeDamage(
          1,
          "Too much smoke! Walk back into fresh, clear air!",
          px,
          py,
          { noKnockback: true }
        );
      }
    } else {
      scene.airLevel = Math.min(100, scene.airLevel + (diff.smokeRecover ?? 26) * dt);
    }
  }

  // 7. Cold Exposure & Warmth Gauge
  if (scene.usesWarmthGauge) {
    const inShelter =
      Boolean(scene.insideBuilding) ||
      (scene.warmthZones || []).some(
        (wz) => Phaser.Math.Distance.Between(px, py, wz.x, wz.y) <= (wz.radius || 95)
      );
    for (const wz of scene.warmthZones || []) {
      if (!scene.lowGraphics) {
        gfx.fillStyle(0xff9b42, 0.14);
        gfx.fillCircle(wz.x, wz.y, wz.radius || 95);
      }
    }
    if (inShelter) {
      scene.warmthLevel = Math.min(100, scene.warmthLevel + 30 * dt);
    } else {
      const coldRate = scene.levelCfg.coldRate || 4.8;
      const diffCold = diff.coldMult ?? (scene.difficultyId === "hard" ? 1.32 : scene.difficultyId === "easy" ? 0.70 : 1.0);
      const waterColdMult = scene.isSwimming ? 2.4 : 1.0;
      scene.warmthLevel = Math.max(0, scene.warmthLevel - coldRate * diffCold * waterColdMult * dt);
      if (scene.warmthLevel <= 0 && now - scene.lastWarmthDamageAt >= 2400) {
        scene.lastWarmthDamageAt = now;
        scene.takeDamage(
          1,
          "Too cold! Warm up near a campfire or step indoors!",
          px,
          py,
          { noKnockback: true }
        );
      }
    }
  }

  // 8. Electrified Puddles (linked to breaker taskNode)
  for (const ep of scene.electricPuddleEntities || []) {
    if (ep.breakerTaskId && scene.completedObjectives.has(ep.breakerTaskId)) {
      if (ep.live) {
        ep.live = false;
        ep.sprite.setTint(0x88b4cc);
      }
    }
    if (ep.live) {
      if (!scene.lowGraphics && Math.sin(now * 0.03) > 0.2) {
        gfx.lineStyle(2, 0xffe86b, 0.9);
        gfx.strokeRect(ep.x - ep.w / 2, ep.y - ep.h / 2, ep.w, ep.h);
      }
      const inPuddle =
        px >= ep.x - ep.w / 2 &&
        px <= ep.x + ep.w / 2 &&
        py >= ep.y - ep.h / 2 &&
        py <= ep.y + ep.h / 2;
      if (inPuddle && scene.jumpZ <= 6) {
        soundFX.playShock();
        scene.takeDamage(
          2,
          "Live wire in the water! Turn off the Power Switch outside first!",
          ep.x,
          ep.y,
          { knockbackSpeed: 290 }
        );
      }
    }
  }

  // 9. Telegraphed Storm Cloud Lightning Strikes (Only visible storm-cloud lightning — never sky-circle rocks!)
  const strikeIntMult = diff.telegraphIntervalMult ?? spdMult;
  const strikeWarnMs = diff.telegraphWarnMs ?? (scene.difficultyId === "easy" ? 1650 : scene.difficultyId === "hard" ? 1020 : 1320);
  for (const ts of scene.telegraphSpawners || []) {
    if (ts.stopWhenMissionDone && scene.completedMissions.has(ts.stopWhenMissionDone)) continue;
    if (Phaser.Math.Distance.Between(px, py, ts.x, ts.y) > (ts.triggerRadius || 420)) continue;
    if (now >= ts.nextSpawnAt) {
      ts.nextSpawnAt = now + (ts.intervalMs || 2800) / strikeIntMult;
      const sx = Phaser.Math.Clamp(px + (Math.random() - 0.5) * 90, ts.x - (ts.spread || 140), ts.x + (ts.spread || 140));
      const sy = Phaser.Math.Clamp(py + (Math.random() - 0.5) * 90, ts.y - (ts.spread || 140), ts.y + (ts.spread || 140));
      scene.activeStrikes.push({
        x: sx,
        y: sy,
        kind: "lightning",
        radius: ts.radius || 38,
        damage: 2,
        startedAt: now,
        impactAt: now + strikeWarnMs,
      });
    }
  }
  for (let i = scene.activeStrikes.length - 1; i >= 0; i -= 1) {
    const sk = scene.activeStrikes[i];
    const progress = Math.min(1, (now - sk.startedAt) / Math.max(1, sk.impactAt - sk.startedAt));
    const col = 0x9ceeff;
    // Overhead storm cloud shadow & electric telegraph ring
    ogfx.fillStyle(0x1b2b44, 0.34 * progress);
    ogfx.fillEllipse(sk.x, sk.y - 120, sk.radius * 1.6, 20);
    ogfx.lineStyle(2, 0x9ceeff, 0.45 + progress * 0.45);
    ogfx.lineBetween(sk.x, sk.y - 115, sk.x + Math.sin(now * 0.04) * 6, sk.y - 115 + 115 * progress);
    ogfx.lineStyle(2.5, col, 0.85);
    ogfx.strokeCircle(sk.x, sk.y, sk.radius);
    ogfx.fillStyle(col, 0.16 + progress * 0.28);
    ogfx.fillCircle(sk.x, sk.y, sk.radius * progress);

    if (now >= sk.impactAt) {
      soundFX.playShock();
      scene.soundRipples.push({ x: sk.x, y: sk.y, r: 8, maxR: sk.radius * 1.4, alpha: 0.9, color: col });
      if (Phaser.Math.Distance.Between(px, py, sk.x, sk.y) <= sk.radius) {
        scene.takeDamage(
          sk.damage,
          "Hit by lightning! Step out of the glowing blue circles!",
          sk.x,
          sk.y,
          { knockbackSpeed: 240 }
        );
      }
      scene.activeStrikes.splice(i, 1);
    }
  }

  // 10. Periodic Crosswind Gusts & Scheduled Direction Shifts (with advance visual wind-vane warning!)
  if (scene.windGustConfig) {
    const wg = scene.windGustState;
    const dirs = Array.isArray(scene.windGustConfig.directions) ? scene.windGustConfig.directions : null;
    if (dirs && dirs.length > 1) {
      const warnMs = scene.windGustConfig.shiftWarnMs || 3500;
      if (!wg.shiftWarning && now >= wg.nextShiftAt - warnMs) {
        wg.shiftWarning = true;
        const nextIdx = (wg.dirIndex + 1) % dirs.length;
        wg.pendingDirLabel = dirs[nextIdx].label || "New Wind";
        soundFX.playWarningPulse?.();
        scene.showToast(`Wind Vane spinning! Wind is changing to ${wg.pendingDirLabel} soon!`);
      }
      if (now >= wg.nextShiftAt) {
        wg.dirIndex = (wg.dirIndex + 1) % dirs.length;
        const dObj = dirs[wg.dirIndex];
        wg.dirX = dObj.dirX ?? dObj.x ?? wg.dirX;
        wg.dirY = dObj.dirY ?? dObj.y ?? wg.dirY;
        wg.label = dObj.label || "New Wind";
        wg.shiftWarning = false;
        wg.pendingDirLabel = "";
        wg.nextShiftAt = now + (scene.windGustConfig.shiftIntervalMs || 9500);
        scene.showToast(`Wind changed: ${wg.label}!`);
      }
    }

    if (scene.windGustConfig.alwaysBlowing) {
      wg.phase = "blowing";
    } else if (now >= wg.nextTransitionAt) {
      if (wg.phase === "calm") {
        wg.phase = "warning";
        wg.nextTransitionAt = now + (diff.windWarnMs ?? 1450);
        soundFX.playWarningPulse();
      } else if (wg.phase === "warning") {
        wg.phase = "blowing";
        wg.nextTransitionAt = now + (diff.windBlowMs ?? 2400);
      } else {
        wg.phase = "calm";
        wg.nextTransitionAt = now + (scene.windGustConfig.calmMs || 3800) * (diff.windCalmMult ?? 1.0);
      }
    }
    if (
      wg.phase === "blowing" &&
      !scene.windGustConfig.kiteOnlyWind &&
      !isPlayerShelteredFromWind(scene) &&
      !scene.isGrappling &&
      !scene.isWaterRecovering
    ) {
      const pushDx = wg.dirX * wg.strength * dt;
      const pushDy = wg.dirY * wg.strength * dt;
      const canX =
        !scene.isPositionSolidBlocked?.(scene.player.x + pushDx, scene.player.y, 10, 9) &&
        (scene.canSwim || !scene.isFootprintWaterBlocked(scene.player.x + pushDx, scene.player.y, 9, 8));
      if (canX) scene.player.x += pushDx;
      const canY =
        !scene.isPositionSolidBlocked?.(scene.player.x, scene.player.y + pushDy, 10, 9) &&
        (scene.canSwim || !scene.isFootprintWaterBlocked(scene.player.x, scene.player.y + pushDy, 9, 8));
      if (canY) scene.player.y += pushDy;
    }
    if (wg.phase !== "calm" && !scene.lowGraphics) {
      const streakColor = wg.shiftWarning ? 0xffd27a : wg.phase === "blowing" ? 0xe8faff : 0xffe59e;
      ogfx.lineStyle(2, streakColor, wg.phase === "blowing" ? 0.58 : 0.35);
      for (let k = 0; k < 6; k += 1) {
        const wy = py - 150 + k * 60 + Math.sin(now * 0.002 + k) * 14;
        const wx = px - 190 + (((now * 0.42 + k * 65) % 380 + 380) % 380);
        ogfx.lineBetween(wx, wy, wx + wg.dirX * 44, wy + wg.dirY * 44);
      }
    }
  }

  // 11. Floodlights & Sea Turtle Hatchlings (M11)
  for (const fl of scene.floodlightEntities || []) {
    if (fl.taskId && scene.completedObjectives.has(fl.taskId)) {
      if (fl.on) {
        fl.on = false;
        fl.sprite.setTint(0x708090);
      }
    }
    if (fl.on) {
      gfx.fillStyle(0xfff4c2, 0.24);
      gfx.fillCircle(fl.x, fl.y + 42, fl.radius || 115);
    }
  }
  for (const ht of scene.hatchlingEntities || []) {
    if (ht.reachedSea) continue;
    const anyMissionFloodlightOn = (scene.floodlightEntities || []).some(
      (fl) => fl.on && (!fl.missionId || fl.missionId === (ht.missionId || 11))
    );
    const nearBrightFanoos = scene.fanoosActive && Phaser.Math.Distance.Between(px, py, ht.x, ht.y) <= 135;
    const nearFloodlight = (scene.floodlightEntities || []).some(
      (fl) => fl.on && Phaser.Math.Distance.Between(fl.x, fl.y + 42, ht.x, ht.y) <= (fl.radius || 115)
    );
    ht.confused = nearBrightFanoos || nearFloodlight || anyMissionFloodlightOn;
    if (!anyMissionFloodlightOn && scene.fanoosActive && now - (scene.lastTurtleLampToastAt || 0) >= 5000) {
      scene.lastTurtleLampToastAt = now;
      scene.showToast("Turn your Lamp OFF [F] so the baby sea turtles can see the dark ocean!");
    }
    if (!ht.confused && ht.targetX != null && ht.targetY != null) {
      const distGoal = Phaser.Math.Distance.Between(ht.x, ht.y, ht.targetX, ht.targetY);
      if (distGoal <= 16) {
        ht.reachedSea = true;
        ht.sprite.setVisible(false);
        scene.completeObjective("hatchlings:m11");
        scene.showToast("Baby sea turtles reached the dark ocean safely!");
        scene.saveCheckpointState?.();
        scene.evaluateMissionCompletion(ht.missionId || 11);
      } else {
        const ang = Phaser.Math.Angle.Between(ht.x, ht.y, ht.targetX, ht.targetY);
        ht.x += Math.cos(ang) * 24 * dt;
        ht.y += Math.sin(ang) * 24 * dt;
        ht.sprite.setPosition(ht.x, ht.y);
      }
    } else if (ht.confused) {
      ht.sprite.setPosition(ht.x + Math.sin(now * 0.015) * 4, ht.y);
    }
  }

  // 12. Interactive Escort NPC (M16)
  if (scene.escortEntity && !scene.escortEntity.reachedGoal) {
    const es = scene.escortEntity;
    const distP = Phaser.Math.Distance.Between(px, py, es.x, es.y);
    const guardClose = (scene.guardEntities || []).some(
      (g) => g.state === "chase" && Phaser.Math.Distance.Between(g.x, g.y, es.x, es.y) <= 130
    );
    if (guardClose) {
      es.badge.setText("Hiding").setBackgroundColor("#B8791B");
    } else if (!es.following) {
      es.badge.setText("Waiting [E]").setBackgroundColor("#3E7180");
    } else {
      es.badge.setText("Following").setBackgroundColor("#141E30");
      if (distP > 54 && distP < 420) {
        const ang = Phaser.Math.Angle.Between(es.x, es.y, px, py);
        const step = Math.min(185 * dt, distP - 48);
        const nx = es.x + Math.cos(ang) * step;
        const ny = es.y + Math.sin(ang) * step;
        if (!scene.isFootprintWaterBlocked(nx, es.y, 9, 8) && !scene.isPositionSolidBlocked?.(nx, es.y, 9, 8)) {
          es.x = nx;
        }
        if (!scene.isFootprintWaterBlocked(es.x, ny, 9, 8) && !scene.isPositionSolidBlocked?.(es.x, ny, 9, 8)) {
          es.y = ny;
        }
      }
    }
    es.sprite.setPosition(es.x, es.y);
    es.sprite.setFlipX(px < es.x);
    es.badge.setPosition(es.x, es.y - 34);

    if (
      es.goalX != null &&
      es.goalY != null &&
      Phaser.Math.Distance.Between(es.x, es.y, es.goalX, es.goalY) <= 58
    ) {
      es.reachedGoal = true;
      es.badge.setText("Safe!").setBackgroundColor("#2F7D4A");
      scene.completeObjective(es.goalObjectiveId || "m16_escort_safe");
      soundFX.playCheckpoint();
      scene.showToast(`${es.label || "Elder"} reached the Clinic safely!`);
      scene.evaluateMissionCompletion(es.missionId || 16);
    }
  }
}

export function getDirectionalCurrentPush(scene, px, py) {
  let vx = 0;
  let vy = 0;
  const currentMult = scene.diff?.currentSpeed ?? 1.0;
  for (const cz of scene.currentZones || []) {
    const startedOk = !cz.startWhenTaskDone || Boolean(scene.completedObjectives?.has(cz.startWhenTaskDone));
    const isStopped = Boolean(
      !startedOk ||
        (cz.stopWhenTaskDone && scene.completedObjectives?.has(cz.stopWhenTaskDone)) ||
        (cz.stopWhenMissionDone && scene.completedMissions?.has(cz.stopWhenMissionDone)) ||
        scene.freeRoamFestival
    );
    if (isStopped && (cz.drainProgress ?? 1) < 0.15) continue;
    if (px >= cz.x && px <= cz.x + cz.w && py >= cz.y && py <= cz.y + cz.h) {
      const scale = (cz.drainProgress ?? 1) * (cz.surgeFactor ?? 1) * currentMult;
      vx += (cz.vx || 0) * scale;
      vy += (cz.vy || 0) * scale;
    }
  }
  return { vx, vy };
}

export function getSurvivalHudFields(scene) {
  const wg = scene.windGustState;
  const windPhase = scene.windGustConfig ? wg?.phase || "calm" : "";
  return {
    usesAirGauge: Boolean(scene.usesAirGauge),
    airLevel: Math.round(scene.airLevel ?? 100),
    usesWarmthGauge: Boolean(scene.usesWarmthGauge),
    warmthLevel: Math.round(scene.warmthLevel ?? 100),
    windPhase,
    windLabel: scene.windGustConfig ? wg?.label || "Wind" : "",
    windShiftWarning: Boolean(wg?.shiftWarning),
    pendingWindLabel: wg?.pendingDirLabel || "",
    windSheltered: windPhase ? isPlayerShelteredFromWind(scene) : false,
    kiteActive: Boolean(scene.kiteEntity?.launched),
    kiteRingsDone: scene.kiteEntity?.ringsCleared || 0,
    kiteRingsTotal: scene.kiteEntity?.totalRings || 0,
    hasEscort: Boolean(scene.escortEntity && !scene.escortEntity.reachedGoal),
    escortFollowing: Boolean(scene.escortEntity?.following),
  };
}

function isPersonGroundClear(scene, x, y, ww, wh) {
  if (x < 40 || x > ww - 40 || y < 40 || y > wh - 40) return false;
  if (scene.isPositionSolidBlocked?.(x, y, 10, 9)) return false;
  if (scene.isFootprintWaterBlocked?.(x, y, 9, 8)) return false;
  return true;
}

function canPushPlayerStep(scene, x, y, ww, wh) {
  if (x < 36 || x > ww - 36 || y < 36 || y > wh - 36) return false;
  if (scene.isPositionSolidBlocked?.(x, y, 11, 10)) return false;
  if ((!scene.canSwim || scene.ridingBicycle) && scene.isFootprintWaterBlocked?.(x, y, 10, 9)) {
    return false;
  }
  return true;
}

function tryOffsetPerson(scene, p, dx, dy, ww, wh) {
  if (Math.abs(dx) < 0.01 && Math.abs(dy) < 0.01) return false;
  const maxOff = p.maxOffset || 34;
  let moved = false;

  const tryX = p.x + dx;
  if (
    Math.hypot(tryX - p.homeX, p.y - p.homeY) <= maxOff &&
    isPersonGroundClear(scene, tryX, p.y, ww, wh)
  ) {
    p.x = tryX;
    moved = true;
  }

  const tryY = p.y + dy;
  if (
    Math.hypot(p.x - p.homeX, tryY - p.homeY) <= maxOff &&
    isPersonGroundClear(scene, p.x, tryY, ww, wh)
  ) {
    p.y = tryY;
    moved = true;
  }

  return moved;
}

export function updatePeoplePhysicsAndAvoidance(scene, dt) {
  if (!scene?.player || scene.hasFailed || scene.isFinishing) return;
  const ww = scene.levelCfg?.worldWidth || 2560;
  const wh = scene.levelCfg?.worldHeight || 1760;
  const now = scene.time?.now || 0;
  const mvx = scene.moveVel?.x || 0;
  const mvy = scene.moveVel?.y || 0;
  const playerCanCollide = !scene.isGrappling && !scene.isDashing && (scene.jumpZ || 0) <= 12;

  const people = [];

  for (const n of scene.npcEntities || []) {
    if (!n?.sprite?.visible) continue;
    const homeX = n.homeX ?? n.x ?? n.sprite.x;
    const homeY = n.homeY ?? n.y ?? n.sprite.y;
    people.push({
      kind: "npc",
      ref: n,
      x: n.sprite.x,
      y: n.sprite.y,
      homeX,
      homeY,
      maxOffset: 34,
      canSidestep: true,
      returnSpeed: 32,
      minPlayerDist: 25,
      yieldWeight: 0.65,
      isConversing: Boolean(
        scene.activeConversationSpeaker &&
          n.name &&
          String(n.name).toLowerCase().includes(String(scene.activeConversationSpeaker).toLowerCase())
      ),
    });
  }

  for (const g of scene.guardEntities || []) {
    if (!g?.sprite?.visible) continue;
    const baseX = g.resolved && g.moveAfterResolveX != null ? g.moveAfterResolveX : g.homeX ?? g.x;
    const baseY = g.resolved && g.moveAfterResolveY != null ? g.moveAfterResolveY : g.homeY ?? g.y;
    const isHelpfulOrResolved =
      g.role === "helpful" || (g.resolved && (g.role === "concerned" || g.role === "social"));
    const isMovingPatrol = (g.waypoints?.length || 0) > 1 && !g.resolved;
    people.push({
      kind: "guard",
      ref: g,
      x: g.x,
      y: g.y,
      homeX: baseX,
      homeY: baseY,
      maxOffset: 32,
      canSidestep: isHelpfulOrResolved && !isMovingPatrol,
      returnSpeed: isHelpfulOrResolved && !isMovingPatrol ? 30 : 0,
      minPlayerDist: g.role === "hostile" ? 21 : 26,
      yieldWeight: g.role === "hostile" ? 0.15 : isMovingPatrol ? 0.45 : 0.65,
      isHostile: g.role === "hostile",
      isConversing: false,
    });
  }

  for (const mp of scene.marketPedestrians || []) {
    if (!mp?.sprite?.visible) continue;
    const baseX = mp.baseX ?? mp.x;
    const baseY = mp.baseY ?? mp.y;
    people.push({
      kind: "ped",
      ref: mp,
      x: mp.x,
      y: mp.y,
      homeX: baseX,
      homeY: baseY,
      maxOffset: 34,
      canSidestep: true,
      returnSpeed: 38,
      minPlayerDist: 25,
      yieldWeight: 0.9,
      isConversing: false,
    });
  }

  if (scene.escortEntity && !scene.escortEntity.reachedGoal && scene.escortEntity.sprite?.visible) {
    const es = scene.escortEntity;
    people.push({
      kind: "escort",
      ref: es,
      x: es.x,
      y: es.y,
      homeX: es.x,
      homeY: es.y,
      maxOffset: 28,
      canSidestep: !es.following,
      returnSpeed: 0,
      minPlayerDist: 25,
      yieldWeight: es.following ? 0.5 : 0.7,
      isConversing: false,
    });
  }

  if (!people.length) return;

  // 1. Player <-> Person gentle resistance & polite sidestepping
  let px = scene.player.x;
  let py = scene.player.y;

  for (const p of people) {
    const adx = Math.abs(px - p.x);
    const ady = Math.abs(py - p.y);
    if (adx > 84 && ady > 84) {
      // Far from player -> gently drift back toward home/path if previously displaced
      if (p.returnSpeed > 0 && now >= (p.ref.sidestepHoldUntil || 0)) {
        const rx = p.homeX - p.x;
        const ry = p.homeY - p.y;
        const rDist = Math.hypot(rx, ry);
        if (rDist > 1.5) {
          const step = Math.min(p.returnSpeed * dt, rDist);
          tryOffsetPerson(scene, p, (rx / rDist) * step, (ry / rDist) * step, ww, wh);
        }
      }
      continue;
    }

    const dx = px - p.x;
    const dy = py - p.y;
    const dist = Math.hypot(dx, dy);

    // Polite sidestep when player approaches closely
    if (playerCanCollide && p.canSidestep && !p.isConversing && dist < 39 && dist > 0.05) {
      const awayX = -dx / dist;
      const awayY = -dy / dist;
      const sign = p.ref.sidestepSign || 1;
      const perpX = -awayY * sign;
      const perpY = awayX * sign;

      // Blend radial-away + lateral sidestep so person steps cleanly beside the path
      const dirX = awayX * 0.42 + perpX * 0.85;
      const dirY = awayY * 0.42 + perpY * 0.85;
      const dLen = Math.hypot(dirX, dirY) || 1;
      const stepMag = Math.min(92 * dt, (39 - dist) * 0.72 + 1.15);

      let stepped = tryOffsetPerson(scene, p, (dirX / dLen) * stepMag, (dirY / dLen) * stepMag, ww, wh);
      if (!stepped) {
        p.ref.sidestepSign = -sign;
        const altDirX = awayX * 0.42 - perpX * 0.85;
        const altDirY = awayY * 0.42 - perpY * 0.85;
        const altLen = Math.hypot(altDirX, altDirY) || 1;
        stepped = tryOffsetPerson(scene, p, (altDirX / altLen) * stepMag, (altDirY / altLen) * stepMag, ww, wh);
      }
      if (stepped) {
        p.ref.sidestepHoldUntil = now + 820;
      }
    } else if (dist > 66 && p.returnSpeed > 0 && now >= (p.ref.sidestepHoldUntil || 0)) {
      const rx = p.homeX - p.x;
      const ry = p.homeY - p.y;
      const rDist = Math.hypot(rx, ry);
      if (rDist > 1.5) {
        const step = Math.min(p.returnSpeed * dt, rDist);
        tryOffsetPerson(scene, p, (rx / rDist) * step, (ry / rDist) * step, ww, wh);
      }
    }

    // Gentle physical resistance + smooth tangential glide around person
    if (playerCanCollide) {
      const ndx = px - p.x;
      const ndy = py - p.y;
      const ndist = Math.hypot(ndx, ndy);
      if (ndist < p.minPlayerDist) {
        const pen = p.minPlayerDist - ndist;
        const nx = ndist > 0.05 ? ndx / ndist : 0;
        const ny = ndist > 0.05 ? ndy / ndist : 1;
        const tangX = -ny;
        const tangY = nx;
        const moveDotTang = mvx * tangX + mvy * tangY;
        const tangPush = Math.abs(moveDotTang) > 8 ? Math.sign(moveDotTang) * 0.42 : 0;

        const pushMag = Math.min(pen * 0.65 + 0.55, 5.2);
        const pushX = (nx + tangX * tangPush) * pushMag;
        const pushY = (ny + tangY * tangPush) * pushMag;

        if (canPushPlayerStep(scene, px + pushX, py, ww, wh)) {
          px += pushX;
        }
        if (canPushPlayerStep(scene, px, py + pushY, ww, wh)) {
          py += pushY;
        }
      }
    }
  }

  if (px !== scene.player.x || py !== scene.player.y) {
    const shiftX = px - scene.player.x;
    const shiftY = py - scene.player.y;
    scene.player.x = px;
    scene.player.y = py;
    if (scene.player.body?.position) {
      scene.player.body.position.x += shiftX;
      scene.player.body.position.y += shiftY;
    }
  }

  // 2. Person <-> Person avoidance (prevents walking straight through each other)
  const minPersonSep = 25;
  for (let i = 0; i < people.length; i++) {
    const a = people[i];
    for (let j = i + 1; j < people.length; j++) {
      const b = people[j];
      if (Math.abs(a.x - b.x) >= minPersonSep || Math.abs(a.y - b.y) >= minPersonSep) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy);
      if (dist >= minPersonSep) continue;

      const pen = minPersonSep - dist;
      const nx = dist > 0.05 ? dx / dist : 1;
      const ny = dist > 0.05 ? dy / dist : 0;
      const perpX = -ny * (a.ref.sidestepSign || 1);
      const perpY = nx * (a.ref.sidestepSign || 1);

      const sepX = nx * 0.78 + perpX * 0.35;
      const sepY = ny * 0.78 + perpY * 0.35;
      const sLen = Math.hypot(sepX, sepY) || 1;
      const ux = sepX / sLen;
      const uy = sepY / sLen;

      const totalW = Math.max(0.05, a.yieldWeight + b.yieldWeight);
      const aShare = a.yieldWeight / totalW;
      const bShare = b.yieldWeight / totalW;
      const push = Math.min(pen * 0.55 + 0.5, 4.0);

      if (aShare > 0.05) {
        const movedA = tryOffsetPerson(scene, a, -ux * push * aShare, -uy * push * aShare, ww, wh);
        if (movedA) a.ref.sidestepHoldUntil = now + 500;
      }
      if (bShare > 0.05) {
        const movedB = tryOffsetPerson(scene, b, ux * push * bShare, uy * push * bShare, ww, wh);
        if (movedB) b.ref.sidestepHoldUntil = now + 500;
      }
    }
  }

  // 3. Synchronize displaced positions cleanly back to sprites/entities
  for (const p of people) {
    if (p.kind === "npc") {
      p.ref.avoidOffsetX = p.x - p.homeX;
      p.ref.avoidOffsetY = p.y - p.homeY;
      p.ref.sprite.setPosition(p.x, p.y);
    } else if (p.kind === "guard") {
      p.ref.x = p.x;
      p.ref.y = p.y;
      if (p.ref.role === "concerned" || p.ref.role === "social") {
        p.ref.avoidOffsetX = p.x - p.homeX;
        p.ref.avoidOffsetY = p.y - p.homeY;
      }
      p.ref.sprite.setPosition(p.x, p.y);
      if (p.ref.alertBadge?.visible) {
        p.ref.alertBadge.setPosition(p.x, p.y - 32);
      }
    } else if (p.kind === "ped") {
      p.ref.avoidOffsetX = p.x - p.homeX;
      p.ref.avoidOffsetY = p.y - p.homeY;
      p.ref.x = p.x;
      p.ref.y = p.y;
      p.ref.sprite.setPosition(p.x, p.y);
    } else if (p.kind === "escort") {
      p.ref.x = p.x;
      p.ref.y = p.y;
      p.ref.sprite.setPosition(p.x, p.y);
      p.ref.badge?.setPosition(p.x, p.y - 34);
    }
  }
}
