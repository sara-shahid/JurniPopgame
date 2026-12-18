import { memo, useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Flame,
  HelpCircle,
  Pause,
  Anchor,
  Coins,
  Compass,
  Hand,
  Heart,
  Trophy,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  CheckCircle2,
  ChevronRight,
  Zap,
  Lamp,
  KeyRound,
  ArrowUp,
  Waves,
  Flag,
  Wind,
  Thermometer,
  EyeOff,
  Users,
  Mic,
  MicOff,
  Eye,
  MapPin,
  X,
} from "lucide-react";
import ExpressivePortrait from "./ExpressivePortrait.jsx";

const KEY_LABELS = {
  key_cottage_porch: "Bakery Key",
  key_ivy_house: "Ivy House Key",
  key_haveli_seal: "Garden Key",
  m3_pier_key: "Pier Key",
  m3_farhan_compass: "Farhan's Gold Compass",
  key_cargo_manifest: "Boat House Key",
  key_frost_pass: "Lodge Key",
  m5_keep_key: "Sky-Lift Key",
  key_citadel_archive: "Terrace Key",
};

export function VirtualJoystick({ onStickChange, sizeClass = "", ariaLabel = "Move Joystick" }) {
  const padRef = useRef(null);
  const knobRef = useRef(null);
  const ringRef = useRef(null);
  const activePointer = useRef(null);
  const onStickRef = useRef(onStickChange);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    onStickRef.current = onStickChange;
  }, [onStickChange]);

  const applyVisual = (dx, dy, active) => {
    if (knobRef.current) {
      knobRef.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${active ? 1.06 : 1})`;
    }
    if (ringRef.current) {
      ringRef.current.style.opacity = active ? "0.95" : "0.42";
    }
  };

  const updateFromClient = (clientX, clientY) => {
    const rect = padRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const maxR = Math.max(26, Math.min(42, rect.width * 0.36));
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const rawDist = Math.hypot(dx, dy);

    if (rawDist > maxR) {
      dx = (dx / rawDist) * maxR;
      dy = (dy / rawDist) * maxR;
    }
    applyVisual(dx, dy, true);

    const norm = Math.min(1, rawDist / maxR);
    const deadzone = 0.16;
    if (norm <= deadzone) {
      onStickRef.current?.(0, 0);
      return;
    }
    const scaled = Math.pow((norm - deadzone) / (1 - deadzone), 1.55);
    const dirX = rawDist > 0.0001 ? dx / Math.min(rawDist, maxR) : 0;
    const dirY = rawDist > 0.0001 ? dy / Math.min(rawDist, maxR) : 0;
    const outX = dirX * scaled;
    const outY = dirY * scaled;
    const outMag = Math.hypot(outX, outY);
    if (outMag > 1) {
      onStickRef.current?.(outX / outMag, outY / outMag);
    } else {
      onStickRef.current?.(outX, outY);
    }
  };

  const reset = () => {
    if (activePointer.current === null && !dragging) return;
    activePointer.current = null;
    setDragging(false);
    applyVisual(0, 0, false);
    onStickRef.current?.(0, 0);
  };

  useEffect(() => {
    const handlePointerUpOrCancel = (e) => {
      if (activePointer.current !== null && (e.pointerId === undefined || e.pointerId === activePointer.current)) {
        reset();
      }
    };
    const handleVisibility = () => {
      if (document.hidden) reset();
    };
    window.addEventListener("pointerup", handlePointerUpOrCancel);
    window.addEventListener("pointercancel", handlePointerUpOrCancel);
    window.addEventListener("blur", reset);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      window.removeEventListener("pointerup", handlePointerUpOrCancel);
      window.removeEventListener("pointercancel", handlePointerUpOrCancel);
      window.removeEventListener("blur", reset);
      document.removeEventListener("visibilitychange", handleVisibility);
      onStickRef.current?.(0, 0);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={padRef}
      onPointerDown={(e) => {
        e.preventDefault();
        e.stopPropagation();
        try {
          e.currentTarget.setPointerCapture?.(e.pointerId);
        } catch {
          // Fallback window listeners handle environments without pointer capture
        }
        activePointer.current = e.pointerId;
        setDragging(true);
        updateFromClient(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (activePointer.current === e.pointerId) {
          e.preventDefault();
          updateFromClient(e.clientX, e.clientY);
        }
      }}
      onPointerUp={(e) => {
        if (activePointer.current === e.pointerId) {
          e.preventDefault();
          reset();
        }
      }}
      onPointerCancel={(e) => {
        if (activePointer.current === e.pointerId) reset();
      }}
      onLostPointerCapture={() => reset()}
      onContextMenu={(e) => e.preventDefault()}
      className={`relative rounded-full bg-[#141E30]/88 backdrop-blur-xs border-2 touch-none select-none flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.45)] cursor-grab active:cursor-grabbing shrink-0 transition-colors ${
        dragging ? "border-[#FFE59E] ring-2 ring-[#E8B45B]/35" : "border-[#E8B45B]/65"
      } ${
        sizeClass ||
        "w-[84px] h-[84px] sm:w-28 sm:h-28 [@media(max-height:480px)]:w-20 [@media(max-height:480px)]:h-20"
      }`}
      aria-label={ariaLabel}
    >
      {/* Directional guide ticks */}
      <span className="absolute top-1.5 w-1 h-1.5 rounded-full bg-[#F4EBDD]/35 pointer-events-none" />
      <span className="absolute bottom-1.5 w-1 h-1.5 rounded-full bg-[#F4EBDD]/35 pointer-events-none" />
      <span className="absolute left-1.5 w-1.5 h-1 rounded-full bg-[#F4EBDD]/35 pointer-events-none" />
      <span className="absolute right-1.5 w-1.5 h-1 rounded-full bg-[#F4EBDD]/35 pointer-events-none" />

      <div
        ref={ringRef}
        style={{ opacity: 0.42 }}
        className="w-12 h-12 sm:w-14 sm:h-14 [@media(max-height:480px)]:w-10 [@media(max-height:480px)]:h-10 rounded-full border border-[#F4EBDD]/40 pointer-events-none transition-opacity"
      />
      <div
        ref={knobRef}
        style={{ transform: "translate3d(0px, 0px, 0) scale(1)" }}
        className={`absolute w-10 h-10 sm:w-11 sm:h-11 [@media(max-height:480px)]:w-8 [@media(max-height:480px)]:h-8 rounded-full border-2 border-[#F4EBDD] shadow-[0_4px_12px_rgba(0,0,0,0.45)] pointer-events-none will-change-transform ${
          dragging ? "bg-[#FFE59E]" : "bg-[#E8B45B]"
        }`}
      />
    </div>
  );
}

export const GameplayTopNav = memo(function GameplayTopNav({
  hud,
  settings,
  onTriggerAction,
  onOpenAtlas,
  onOpenJournal,
  onSelectMissionFocus,
  onToggleVoice,
  onToggleMute,
  onTogglePause,
  onReturnFocus,
}) {
  const isMuted = Boolean(settings?.muted);
  const isVoiceOn = !isMuted && !settings?.voiceMuted && !settings?.textOnlyDialogue;
  const lives = hud?.lives ?? 3;
  const maxLives = hud?.maxLives ?? 3;
  const isSwing = hud?.pocketMode === "swing";
  const pocketTitle = isSwing ? "Rope Swing (Q)" : "Toss Chime Pebble (Q)";

  const handleActionClick = (e, fn) => {
    e.currentTarget.blur();
    fn?.();
    onReturnFocus?.();
  };

  return (
    <header
      data-testid="gameplay-top-nav"
      className="shrink-0 relative z-30 w-full bg-[#141E30] border-b border-[#E8B45B]/40 px-2.5 sm:px-4 py-1.5 sm:py-2 [@media(max-height:480px)]:py-1 text-[#F4EBDD] shadow-md"
    >
      <div className="w-full flex flex-wrap items-center justify-between gap-x-2.5 gap-y-1">
        {/* Left: Hearts, Coins, Lamps, Optional Side Tasks, Level Mission Switcher */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="flex items-center gap-0.5 sm:gap-1" aria-label={`Hearts: ${lives} of ${maxLives}`}>
            {Array.from({ length: maxLives }).map((_, i) => (
              <Heart
                key={i}
                className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                  i < lives
                    ? "fill-[#C56B4B] text-[#E8B45B]"
                    : "text-[#F4EBDD]/25"
                }`}
              />
            ))}
          </div>

          <span className="inline-flex items-center gap-1 font-mono text-xs sm:text-sm tabular-nums font-bold text-[#FFE59E]">
            <Coins className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E8B45B]" />
            <span>{hud?.coins ?? 0}</span>
          </span>

          <span className="hidden sm:inline-flex items-center gap-1 font-mono text-xs tabular-nums text-[#DFC498]" title="Valley Lamps Lit">
            <Lamp className="w-3.5 h-3.5 text-[#E8B45B]" />
            <span>{hud?.lanternsRecovered ?? 0}/{hud?.lanternsTotal ?? 18}</span>
          </span>

          <span
            className="inline-flex items-center gap-1 font-mono text-xs sm:text-sm tabular-nums font-bold text-[#FFE59E]"
            title="Rescue Keys (skip 1 hard step in Help Me)"
          >
            <KeyRound className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E8B45B]" />
            <span>{hud?.rescueKeys ?? 0}</span>
          </span>

          {typeof hud?.optionalTotal === "number" && hud.optionalTotal > 0 && (
            <span
              className="hidden md:inline-flex items-center gap-1 font-mono text-xs tabular-nums text-[#8FB7A6]"
              title="Side Tasks in This Land"
            >
              <Flag className="w-3.5 h-3.5" />
              <span>{hud?.optionalDone ?? 0}/{hud.optionalTotal}</span>
            </span>
          )}

          {/* Compact Mission Switcher inside current land */}
          {Array.isArray(hud?.levelMissions) && hud.levelMissions.length > 0 && (
            <div className="hidden sm:inline-flex items-center gap-0.5 bg-[#1E3046] border border-[#E8B45B]/25 rounded-md p-0.5">
              {hud.levelMissions.map((m) => {
                const isActive = m.id === hud.missionId;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={(e) => handleActionClick(e, () => onSelectMissionFocus?.(m.id))}
                    className={`px-1.5 py-0.5 rounded text-[11px] font-mono font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? "bg-[#E8B45B] text-[#141E30]"
                        : m.done
                        ? "text-[#8FB7A6] hover:bg-[#3E7180]/40"
                        : "text-[#DFC498] hover:bg-[#3E7180]/40"
                    }`}
                    title={`Mission ${m.id}: ${m.title}`}
                  >
                    Mission {m.id}
                  </button>
                );
              })}
            </div>
          )}

          {Array.isArray(hud?.inventoryKeys) && hud.inventoryKeys.length > 0 && (
            <span
              className="hidden xl:inline-flex items-center gap-1 text-xs font-medium text-[#FFE59E]"
              title={hud.inventoryKeys.map((id) => KEY_LABELS[id] || id).join(", ")}
            >
              <KeyRound className="w-3.5 h-3.5 text-[#E8B45B] shrink-0" />
              <span className="max-w-[140px] truncate">
                {hud.inventoryKeys.map((id) => KEY_LABELS[id] || id).join(" · ")}
              </span>
            </span>
          )}
        </div>

        {/* Center: Current Objective + Tide/Festival Indicator */}
        <div className="order-last basis-full md:order-none md:basis-auto md:flex-1 md:min-w-[150px] md:max-w-xl flex items-center md:justify-center gap-1.5 text-[11px] sm:text-xs border-t border-[#E8B45B]/15 pt-1 md:border-t-0 md:pt-0">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#E8B45B] shrink-0" />
          {typeof hud?.guidanceStepIndex === "number" && typeof hud?.guidanceTotalSteps === "number" && (
            <span className="px-1.5 py-0.5 rounded bg-[#1E3046] text-[#E8B45B] font-mono text-[10px] font-bold shrink-0">
              {hud.guidanceStepIndex}/{hud.guidanceTotalSteps}
            </span>
          )}
          <span className="font-semibold text-[#F4EBDD] truncate">
            {hud?.activeObjective || "Explore Gulzar Valley"}
          </span>
          {hud?.timedText && (
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#C56B4B]/85 text-[#FFE59E] text-[10px] font-mono font-bold shrink-0">
              <span>{hud.timedText}</span>
            </span>
          )}
          {hud?.tideState && (
            <span className="hidden lg:inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#3E7180]/40 text-[#FFE59E] text-[10px] font-mono shrink-0">
              <Waves className="w-3 h-3" />
              <span>{hud.tideState}</span>
            </span>
          )}
          {hud?.freeRoamFestival && (
            <span className="hidden xl:inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#E8B45B]/20 text-[#FFE59E] text-[10px] font-bold shrink-0">
              <Sparkles className="w-3 h-3" />
              <span>Open Festival</span>
            </span>
          )}
        </div>

        {/* Right: 5-Role Tools, Valley Atlas, Clue Book, Audio, Pause */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={(e) => handleActionClick(e, () => onTriggerAction("fanoos"))}
            className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              hud?.fanoosActive
                ? "bg-[#E8B45B] text-[#141E30]"
                : "bg-[#1E3046] text-[#F4EBDD] hover:bg-[#3E7180]"
            }`}
            title="Turn on Lamp (F)"
            aria-label="Turn on Lamp"
          >
            <Flame className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">[F]</span>
          </button>

          <button
            type="button"
            onClick={(e) => handleActionClick(e, () => onTriggerAction("pocket"))}
            className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              isSwing
                ? "bg-[#E8B45B] text-[#141E30]"
                : "bg-[#1E3046] text-[#F4EBDD] hover:bg-[#3E7180]"
            }`}
            title={pocketTitle}
            aria-label={pocketTitle}
          >
            {isSwing ? (
              <Anchor className="w-3.5 h-3.5" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 text-[#E8B45B]" />
            )}
            <span className="hidden xl:inline">{hud?.pocketLabel || "Pebble"}</span>
            <span className="hidden lg:inline">[Q]</span>
          </button>

          <button
            type="button"
            onClick={(e) => handleActionClick(e, () => onTriggerAction("hint"))}
            className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              hud?.hintBoostActive
                ? "bg-[#E8B45B] text-[#141E30]"
                : "bg-[#1E3046] text-[#F4EBDD] hover:bg-[#3E7180]"
            }`}
            title="Help Me & Step-by-Step Hints (H)"
            aria-label="Help Me & Step-by-Step Hints"
          >
            <HelpCircle
              className={`w-3.5 h-3.5 ${hud?.hintBoostActive ? "text-[#141E30]" : "text-[#E8B45B]"}`}
            />
            <span className="hidden md:inline">Help</span>
            <span className="hidden lg:inline">[H]</span>
          </button>

          <button
            type="button"
            onClick={(e) => handleActionClick(e, () => onTriggerAction("unstuck"))}
            className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              hud?.stuckHintActive
                ? "bg-[#E8B45B] text-[#141E30] ring-2 ring-[#FFE59E] animate-pulse"
                : "bg-[#1E3046] text-[#DFC498] hover:bg-[#3E7180] hover:text-[#F4EBDD]"
            }`}
            title="Move back to nearest safe spot (keeps mission progress)"
            aria-label="Get Unstuck"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span className={hud?.stuckHintActive ? "inline" : "hidden xl:inline"}>Unstuck</span>
          </button>

          {onOpenAtlas && (
            <button
              type="button"
              onClick={(e) => handleActionClick(e, onOpenAtlas)}
              className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-[#1E3046] text-[#F4EBDD] text-xs font-semibold hover:bg-[#3E7180] transition-colors whitespace-nowrap cursor-pointer"
              title="Open Valley Atlas Map (M)"
              aria-label="Open Valley Atlas Map"
            >
              <Compass className="w-3.5 h-3.5 text-[#E8B45B]" />
              <span className="hidden lg:inline">[M]</span>
            </button>
          )}

          <button
            type="button"
            onClick={(e) => handleActionClick(e, onOpenJournal)}
            className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-[#1E3046] text-[#F4EBDD] text-xs font-semibold hover:bg-[#3E7180] transition-colors whitespace-nowrap cursor-pointer"
            title="Open Clue Book (J)"
            aria-label="Open Clue Book"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#DFC498]" />
            <span className="hidden lg:inline">[J]</span>
          </button>

          {onToggleVoice && (
            <button
              type="button"
              onClick={(e) => handleActionClick(e, onToggleVoice)}
              className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 cursor-pointer whitespace-nowrap ${
                isVoiceOn
                  ? "bg-[#1E3046] text-[#8FB7A6] hover:bg-[#3E7180]"
                  : "bg-[#1E3046] text-[#C56B4B] hover:bg-[#3E7180]"
              }`}
              title={isVoiceOn ? "Turn Character Voices Off" : "Turn Character Voices On"}
              aria-label={isVoiceOn ? "Turn Character Voices Off" : "Turn Character Voices On"}
            >
              {isVoiceOn ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
              <span className="hidden xl:inline">{isVoiceOn ? "Voice On" : "Voice Off"}</span>
            </button>
          )}

          {onToggleMute && (
            <button
              type="button"
              onClick={(e) => handleActionClick(e, onToggleMute)}
              className="inline-flex items-center justify-center p-1.5 rounded-lg bg-[#1E3046] text-[#DFC498] hover:bg-[#3E7180] transition-colors shrink-0 cursor-pointer"
              title={isMuted ? "Turn Sound On" : "Mute Sound"}
              aria-label={isMuted ? "Turn Sound On" : "Mute Sound"}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-[#C56B4B]" /> : <Volume2 className="w-4 h-4" />}
            </button>
          )}

          <button
            type="button"
            onClick={(e) => handleActionClick(e, onTogglePause)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#C56B4B] text-[#F4EBDD] text-xs font-semibold hover:bg-[#E8B45B] hover:text-[#141E30] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Pause Game (Esc)"
          >
            <Pause className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Pause</span>
          </button>
        </div>
      </div>
    </header>
  );
});

const GameplayHUD = memo(function GameplayHUD({
  hud,
  conversation,
  lineIndex = 0,
  textHidden = false,
  voicePlaying = false,
  voiceMode = "text-only",
  canReplay = false,
  onReplayConversation,
  onNextLine,
  onSkipText,
  onSkipVoice,
  onDismissConversation,
  onToggleVoice,
  onTriggerAction,
  onVirtualInput,
  onVirtualStick,
  onReturnFocus,
  settings,
  showControls,
  touchControls,
  achievementToast,
}) {
  const activeLine = conversation?.lines?.[lineIndex] || null;
  const totalLines = conversation?.lines?.length || 0;
  const hasMoreLines = lineIndex + 1 < totalLines;
  const isMuted = Boolean(settings?.muted);
  const voiceIsAudible =
    !isMuted &&
    !settings?.voiceMuted &&
    !settings?.textOnlyDialogue &&
    voiceMode !== "text-only";
  const voiceBadgeLabel =
    voiceMode === "prerecorded"
      ? "Character Voice"
      : voiceIsAudible
      ? "Voice On"
      : "Voice Off";

  const [pressedTouchBtn, setPressedTouchBtn] = useState(null);
  const [areaBanner, setAreaBanner] = useState(null);
  const pressTimerRef = useRef(null);
  const areaTimerRef = useRef(null);
  const lastZoneRef = useRef("");
  const activeTouchPointersRef = useRef(new Map());

  useEffect(() => {
    const nextZone = (hud?.zoneName || "").trim();
    if (!nextZone) return;
    const zoneKey = `${hud?.levelId || 0}:${nextZone}`;
    if (lastZoneRef.current === zoneKey) return;
    lastZoneRef.current = zoneKey;
    setAreaBanner({
      key: zoneKey,
      name: nextZone,
      subtitle: (hud?.zoneSubtitle || "").trim(),
      region: (hud?.levelName || "").trim(),
    });
    if (areaTimerRef.current) clearTimeout(areaTimerRef.current);
    areaTimerRef.current = setTimeout(() => setAreaBanner(null), 2800);
  }, [hud?.levelId, hud?.zoneName, hud?.zoneSubtitle, hud?.levelName]);

  useEffect(() => {
    return () => {
      if (areaTimerRef.current) clearTimeout(areaTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const releasePointerId = (pointerId) => {
      for (const [key, pid] of activeTouchPointersRef.current.entries()) {
        if (pointerId === undefined || pid === pointerId) {
          activeTouchPointersRef.current.delete(key);
        }
      }
    };
    const onWinUp = (e) => releasePointerId(e.pointerId);
    const onWinBlur = () => activeTouchPointersRef.current.clear();
    const onVis = () => {
      if (document.hidden) activeTouchPointersRef.current.clear();
    };
    window.addEventListener("pointerup", onWinUp);
    window.addEventListener("pointercancel", onWinUp);
    window.addEventListener("blur", onWinBlur);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      if (pressTimerRef.current) clearTimeout(pressTimerRef.current);
      window.removeEventListener("pointerup", onWinUp);
      window.removeEventListener("pointercancel", onWinUp);
      window.removeEventListener("blur", onWinBlur);
      document.removeEventListener("visibilitychange", onVis);
      activeTouchPointersRef.current.clear();
    };
  }, []);

  const flashTouchButton = (key) => {
    setPressedTouchBtn(key);
    if (pressTimerRef.current) clearTimeout(pressTimerRef.current);
    pressTimerRef.current = setTimeout(() => setPressedTouchBtn(null), 150);
  };

  const handleTouchActionDown = (key, fn, e) => {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.blur();
    if (activeTouchPointersRef.current.has(key)) return;
    activeTouchPointersRef.current.set(key, e.pointerId ?? "mouse");
    flashTouchButton(key);
    fn();
    onReturnFocus?.();
  };

  const releaseTouchButton = (key, e) => {
    const cur = activeTouchPointersRef.current.get(key);
    if (cur === undefined) return;
    if (e?.pointerId === undefined || cur === e.pointerId) {
      activeTouchPointersRef.current.delete(key);
    }
  };

  const isSwing = hud?.pocketMode === "swing";
  const showSurvivalBar =
    hud?.usesAirGauge ||
    hud?.usesWarmthGauge ||
    hud?.windPhase ||
    hud?.kiteActive ||
    hud?.hasEscort ||
    hud?.isHiding ||
    hud?.isSneak ||
    hud?.isSwimming;

  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between p-2.5 sm:p-4 pb-[max(0.625rem,env(safe-area-inset-bottom))] pl-[max(0.625rem,env(safe-area-inset-left))] pr-[max(0.625rem,env(safe-area-inset-right))] [@media(max-height:480px)]:p-2">
      {/* Subtle Low-Health Edge Vignette when at 1 heart */}
      {hud?.lives === 1 && (
        <div
          className="pointer-events-none absolute inset-0 border-4 border-[#C56B4B]/55 shadow-[inset_0_0_48px_rgba(197,107,75,0.45)] animate-pulse"
          aria-hidden="true"
        />
      )}

      {/* Top Region Wrapper: Survival Strip + Achievement Toast + Top-Center Area-Entry Banner */}
      <div className="relative flex flex-col gap-1.5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          {showSurvivalBar ? (
            <div className="flex flex-wrap items-center gap-1.5">
              {hud?.usesAirGauge && (
                <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#141E30]/90 border border-[#76C7D8]/45 px-2.5 py-1 text-[11px] font-semibold text-[#F4EBDD] shadow">
                  <Wind className="w-3.5 h-3.5 text-[#76C7D8]" />
                  <span>Air</span>
                  <div className="w-16 h-2 rounded-full bg-[#1E3046] overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        (hud.airLevel ?? 100) < 35 ? "bg-[#E85D2A]" : "bg-[#76C7D8]"
                      }`}
                      style={{ width: `${Math.max(0, Math.min(100, hud.airLevel ?? 100))}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px]">{hud.airLevel ?? 100}%</span>
                </div>
              )}

              {hud?.usesWarmthGauge && (
                <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#141E30]/90 border border-[#E8B45B]/45 px-2.5 py-1 text-[11px] font-semibold text-[#F4EBDD] shadow">
                  <Thermometer className="w-3.5 h-3.5 text-[#FF9B42]" />
                  <span>Warmth</span>
                  <div className="w-16 h-2 rounded-full bg-[#1E3046] overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        (hud.warmthLevel ?? 100) < 30 ? "bg-[#E85D2A]" : "bg-[#FF9B42]"
                      }`}
                      style={{ width: `${Math.max(0, Math.min(100, hud.warmthLevel ?? 100))}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px]">{hud.warmthLevel ?? 100}%</span>
                </div>
              )}

              {hud?.kiteActive && (
                <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#141E30]/90 border border-[#E8B45B]/65 px-2.5 py-1 text-[11px] font-bold text-[#FFE59E] shadow">
                  <Compass className="w-3.5 h-3.5 text-[#E8B45B]" />
                  <span>
                    Kite Flying · Rings {hud.kiteRingsDone ?? 0}/{hud.kiteRingsTotal ?? 0}
                  </span>
                </div>
              )}

              {hud?.windPhase && hud.windPhase !== "calm" && (
                <div
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold border shadow ${
                    hud.windShiftWarning
                      ? "bg-[#B8791B]/95 border-[#FFE59E] text-[#FFE59E] animate-pulse"
                      : hud.windSheltered
                      ? "bg-[#1E3046]/90 border-[#8FB7A6] text-[#8FB7A6]"
                      : hud.windPhase === "blowing" && !hud.kiteActive
                      ? "bg-[#8A241E]/90 border-[#FFE59E] text-[#FFE59E]"
                      : "bg-[#1E3046]/90 border-[#76C7D8]/60 text-[#E8FAFF]"
                  }`}
                >
                  <Wind className="w-3.5 h-3.5" />
                  <span>
                    {hud.windShiftWarning && hud.pendingWindLabel
                      ? `Wind Shifting → ${hud.pendingWindLabel}`
                      : hud.kiteActive
                      ? hud.windLabel || "Hill Breeze"
                      : hud.windSheltered
                      ? "Out of the Wind"
                      : hud.windPhase === "blowing"
                      ? "Strong Wind! Hide Behind Rocks"
                      : "Wind Picking Up!"}
                  </span>
                </div>
              )}

              {hud?.hasEscort && (
                <div className="inline-flex items-center gap-1 rounded-lg bg-[#141E30]/90 border border-[#E8B45B]/45 px-2.5 py-1 text-[11px] font-semibold text-[#FFE59E] shadow">
                  <Users className="w-3.5 h-3.5" />
                  <span>{hud.escortFollowing ? "Elder: Coming" : "Elder: Waiting [E]"}</span>
                </div>
              )}

              {(hud?.isHiding || hud?.isSneak) && (
                <div
                  className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold border shadow ${
                    hud.isHiding
                      ? "bg-[#2F5D46]/90 border-[#8FB7A6] text-[#F4EBDD]"
                      : "bg-[#141E30]/90 border-[#DFC498]/45 text-[#DFC498]"
                  }`}
                >
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>{hud.isHiding ? "Hidden in Cover" : "Sneaking"}</span>
                </div>
              )}

              {hud?.isSwimming && (
                <div className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold border bg-[#1B4965]/92 border-[#76C7D8] text-[#FFE59E] shadow">
                  <Waves className="w-3.5 h-3.5 text-[#76C7D8]" />
                  <span>Swimming · [C] Stroke · [Space] Hop</span>
                </div>
              )}
            </div>
          ) : (
            <div />
          )}

          {/* Achievement Unlock Toast inside Zone 2 */}
          {achievementToast && (
            <div className="pointer-events-none flex items-center gap-3 rounded-xl bg-[#141E30]/95 border border-[#E8B45B] px-3.5 py-2 shadow-xl animate-jurni-enter max-w-[320px]">
              <Trophy className="w-5 h-5 text-[#E8B45B] shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E8B45B]">
                  Badge Won!
                </p>
                <p className="text-sm font-bold text-[#F4EBDD] truncate">{achievementToast.title}</p>
                {achievementToast.rewardText && (
                  <p className="text-[11px] font-semibold text-[#8FB7A6] truncate">
                    ♥ {achievementToast.rewardText}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Area-Entry Location Notification Banner (pinned cleanly near top-center, auto-hides after 2.8s) */}
        {areaBanner && (
          <div
            key={areaBanner.key}
            data-testid="area-banner"
            role="status"
            aria-live="polite"
            className={`pointer-events-none self-center inline-flex items-center gap-2.5 rounded-xl bg-[#141E30]/92 backdrop-blur-sm border border-[#E8B45B]/75 ring-1 ring-[#FFE59E]/20 px-3.5 py-1.5 sm:px-5 sm:py-2 [@media(max-height:480px)]:px-3 [@media(max-height:480px)]:py-1 shadow-[0_10px_28px_rgba(0,0,0,0.52)] animate-jurni-enter max-w-[92vw] sm:max-w-md ${
              !showSurvivalBar && !achievementToast
                ? "md:mt-0.5"
                : "mt-0.5"
            }`}
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 [@media(max-height:480px)]:w-6 [@media(max-height:480px)]:h-6 rounded-lg bg-[#1E3046] border border-[#E8B45B]/55 flex items-center justify-center shrink-0">
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E8B45B]" />
            </div>
            <div className="min-w-0 text-left">
              {areaBanner.region && (
                <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] text-[#E8B45B]/90 leading-none mb-0.5 truncate [@media(max-height:480px)]:hidden">
                  {areaBanner.region}
                </p>
              )}
              <p className="text-xs sm:text-sm font-display font-bold text-[#FFE59E] leading-tight truncate">
                {areaBanner.name}
              </p>
              {areaBanner.subtitle && (
                <p className="text-[10px] sm:text-[11px] text-[#DFC498] leading-tight truncate [@media(max-height:480px)]:hidden">
                  {areaBanner.subtitle}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Area: Compact Subtitle Bar + Optional 5-Role Touch Controls */}
      <div className="relative flex flex-col gap-1 sm:gap-1.5">
        <div className="flex flex-col items-center justify-end gap-1.5">
          {activeLine && !textHidden ? (
            <div
              className={`pointer-events-auto w-full max-w-[540px] [@media(max-height:480px)]:max-w-[320px] flex items-center gap-2 rounded-lg bg-[#141E30]/78 backdrop-blur-sm text-[#F4EBDD] border border-[#E8B45B]/35 px-2.5 py-1.5 [@media(max-height:480px)]:px-2 [@media(max-height:480px)]:py-1 shadow-lg animate-jurni-enter ${
                touchControls
                  ? "[@media(max-height:480px)_and_(min-width:680px)]:absolute [@media(max-height:480px)_and_(min-width:680px)]:bottom-1 [@media(max-height:480px)_and_(min-width:680px)]:left-[calc(50%-68px)] [@media(max-height:480px)_and_(min-width:680px)]:-translate-x-1/2 [@media(max-height:480px)_and_(min-width:680px)]:w-[min(36vw,295px)] [@media(max-height:480px)_and_(min-width:680px)]:z-20"
                  : ""
              }`}
              role="status"
              aria-live="polite"
              data-testid="dialogue-subtitle"
            >
              <ExpressivePortrait
                speaker={activeLine.speaker}
                mood={activeLine.mood || "warm"}
                isSpeaking={voicePlaying && voiceIsAudible}
                compact
              />
              <div className="flex-1 min-w-0">
                <div className="flex flex-nowrap items-center justify-between gap-1">
                  <div className="flex items-center gap-1 min-w-0">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider truncate ${
                        activeLine.speaker === "Burka Avenger" || activeLine.speaker === "Heroine"
                          ? "text-[#FFE59E]"
                          : activeLine.speaker === "Miko"
                          ? "text-[#FFAD87]"
                          : "text-[#76C7D8]"
                      }`}
                    >
                      {activeLine.speaker === "Heroine" ? "Burka Avenger" : activeLine.speaker}
                    </span>
                    {totalLines > 1 && (
                      <span className="text-[10px] font-mono text-[#DFC498]/70 shrink-0">
                        {lineIndex + 1}/{totalLines}
                      </span>
                    )}
                    {onToggleVoice ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.currentTarget.blur();
                          onToggleVoice();
                          onReturnFocus?.();
                        }}
                        className={`inline-flex items-center gap-0.5 px-1 py-0.5 rounded text-[9px] font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                          voiceIsAudible
                            ? "bg-[#3E7180]/35 text-[#A7E2F0] hover:bg-[#3E7180]/55"
                            : "bg-[#C56B4B]/25 text-[#FFAD87] hover:bg-[#C56B4B]/40"
                        }`}
                        title={voiceIsAudible ? "Turn Character Voices Off" : "Turn Character Voices On"}
                      >
                        {voiceIsAudible ? <Mic className="w-2.5 h-2.5" /> : <MicOff className="w-2.5 h-2.5" />}
                        <span className="hidden sm:inline [@media(max-height:480px)]:hidden">
                          {voiceIsAudible ? "Voice" : "Text"}
                        </span>
                      </button>
                    ) : null}
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {onReplayConversation && voiceIsAudible && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.currentTarget.blur();
                          onReplayConversation();
                          onReturnFocus?.();
                        }}
                        className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#DFC498]/85 hover:text-[#FFE59E] cursor-pointer whitespace-nowrap"
                        title="Hear dialogue again (R)"
                      >
                        <RotateCcw className="w-2.5 h-2.5" />
                        <span className="hidden sm:inline [@media(max-height:480px)]:hidden">Hear</span>
                      </button>
                    )}
                    {voicePlaying && voiceIsAudible && onSkipVoice && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.currentTarget.blur();
                          onSkipVoice();
                          onReturnFocus?.();
                        }}
                        className="inline-flex items-center gap-0.5 px-1 py-0.5 rounded bg-[#1E3046]/80 text-[10px] font-semibold text-[#DFC498] hover:text-[#FFE59E] cursor-pointer whitespace-nowrap"
                        title="Stop spoken voice only; keep subtitle open"
                      >
                        <VolumeX className="w-2.5 h-2.5" />
                      </button>
                    )}
                    {onSkipText && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.currentTarget.blur();
                          onSkipText();
                          onReturnFocus?.();
                        }}
                        className="inline-flex items-center gap-0.5 px-1 py-0.5 rounded bg-[#1E3046]/80 text-[10px] font-semibold text-[#DFC498] hover:text-[#FFE59E] cursor-pointer whitespace-nowrap"
                        title="Hide subtitle text; let voice finish"
                      >
                        <Eye className="w-2.5 h-2.5" />
                      </button>
                    )}
                    {hasMoreLines && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.currentTarget.blur();
                          onNextLine();
                          onReturnFocus?.();
                        }}
                        className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#E8B45B]/20 text-[10px] font-bold text-[#FFE59E] hover:bg-[#E8B45B]/35 cursor-pointer whitespace-nowrap"
                        title="Next line"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.currentTarget.blur();
                        onDismissConversation();
                        onReturnFocus?.();
                      }}
                      data-testid="skip-dialogue-btn"
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#8A241E]/85 border border-[#E8B45B]/40 text-[10px] font-bold text-[#FFE59E] hover:bg-[#C56B4B] cursor-pointer whitespace-nowrap"
                      title="Skip dialogue and voice"
                      aria-label="Skip Dialogue"
                    >
                      <X className="w-2.5 h-2.5 shrink-0" />
                      <span>Skip Dialogue</span>
                    </button>
                  </div>
                </div>
                <p className="text-xs sm:text-[13px] text-[#F4EBDD] leading-snug mt-0.5 line-clamp-2 sm:line-clamp-3">
                  {activeLine.text}
                </p>
              </div>
            </div>
          ) : activeLine && textHidden && voicePlaying && voiceIsAudible ? (
            <div
              className={`pointer-events-auto inline-flex items-center gap-2 rounded-lg bg-[#141E30]/78 backdrop-blur-sm border border-[#E8B45B]/35 px-2.5 py-1 text-[11px] text-[#FFE59E] shadow-md ${
                touchControls
                  ? "[@media(max-height:480px)_and_(min-width:680px)]:absolute [@media(max-height:480px)_and_(min-width:680px)]:bottom-1.5 [@media(max-height:480px)_and_(min-width:680px)]:left-[calc(50%-48px)] [@media(max-height:480px)_and_(min-width:680px)]:-translate-x-1/2"
                  : ""
              }`}
            >
              <Mic className="w-3 h-3 text-[#E8B45B] animate-pulse shrink-0" />
              <span className="font-medium truncate max-w-[140px]">
                {activeLine.speaker === "Heroine" ? "Burka Avenger" : activeLine.speaker} speaking
              </span>
              {onSkipVoice && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.currentTarget.blur();
                    onSkipVoice();
                    onReturnFocus?.();
                  }}
                  className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#C56B4B]/80 text-[#F4EBDD] text-[10px] font-semibold hover:bg-[#E8B45B] hover:text-[#141E30] cursor-pointer whitespace-nowrap"
                  title="Stop spoken voice"
                >
                  <VolumeX className="w-2.5 h-2.5" />
                  <span>Mute</span>
                </button>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.currentTarget.blur();
                  onDismissConversation();
                  onReturnFocus?.();
                }}
                data-testid="skip-dialogue-btn"
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#8A241E]/85 text-[#FFE59E] text-[10px] font-bold hover:bg-[#C56B4B] cursor-pointer whitespace-nowrap"
                title="Skip dialogue and voice"
              >
                <X className="w-2.5 h-2.5" />
                <span>Skip Dialogue</span>
              </button>
            </div>
          ) : canReplay && onReplayConversation ? (
            <div className="w-full flex justify-start">
              <button
                type="button"
                onClick={(e) => {
                  e.currentTarget.blur();
                  onReplayConversation();
                  onReturnFocus?.();
                }}
                className="pointer-events-auto inline-flex items-center gap-1.5 rounded-lg bg-[#141E30]/72 border border-[#E8B45B]/30 px-2 py-1 text-[11px] font-medium text-[#DFC498] hover:text-[#FFE59E] cursor-pointer"
                title="Hear Last Line Again (R)"
              >
                <RotateCcw className="w-3 h-3 text-[#E8B45B]" />
                <span>Hear [R]</span>
              </button>
            </div>
          ) : null}

          {touchControls && (
            <div className="pointer-events-none w-full flex items-end justify-between gap-1.5 sm:gap-3 pt-1">
              {/* Role 1: Smooth Circular Virtual Joystick */}
              <div className="pointer-events-auto flex items-end gap-1.5 shrink-0">
                <VirtualJoystick onStickChange={onVirtualStick} />
              </div>

              {/* Roles 2–5: >=44px Hitboxes for Sneak, Lamp [F], Pebble/Swing [Q], Dash [C], Hop [Space], Use [E] */}
              <div className="pointer-events-auto flex flex-col items-end gap-1.5 sm:gap-2 min-w-0">
                <div className="flex items-center gap-1 sm:gap-2">
                  <button
                    type="button"
                    onPointerDown={(e) =>
                      handleTouchActionDown("sneak", () => onVirtualInput?.("sneak", !hud?.isSneak), e)
                    }
                    onPointerUp={(e) => releaseTouchButton("sneak", e)}
                    onPointerCancel={(e) => releaseTouchButton("sneak", e)}
                    onLostPointerCapture={(e) => releaseTouchButton("sneak", e)}
                    onContextMenu={(e) => e.preventDefault()}
                    className={`min-w-[44px] min-h-[44px] [@media(max-height:480px)]:min-h-[40px] px-2 sm:px-3 rounded-xl border text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1 sm:gap-1.5 touch-none select-none cursor-pointer transition-transform active:scale-95 shadow-md ${
                      hud?.isSneak
                        ? "bg-[#8FB7A6] border-[#F4EBDD] text-[#141E30] ring-2 ring-[#8FB7A6]/45"
                        : "bg-[#141E30]/92 border-[#E8B45B]/50 text-[#F4EBDD]"
                    } ${pressedTouchBtn === "sneak" ? "scale-95 brightness-110" : ""}`}
                    aria-label="Toggle Sneak"
                  >
                    <EyeOff className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span>Sneak</span>
                  </button>
                  <button
                    type="button"
                    onPointerDown={(e) =>
                      handleTouchActionDown("fanoos", () => onTriggerAction("fanoos"), e)
                    }
                    onPointerUp={(e) => releaseTouchButton("fanoos", e)}
                    onPointerCancel={(e) => releaseTouchButton("fanoos", e)}
                    onLostPointerCapture={(e) => releaseTouchButton("fanoos", e)}
                    onContextMenu={(e) => e.preventDefault()}
                    className={`min-w-[44px] min-h-[44px] [@media(max-height:480px)]:min-h-[40px] px-2 sm:px-3 rounded-xl border text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1 sm:gap-1.5 touch-none select-none cursor-pointer transition-transform active:scale-95 shadow-md ${
                      hud?.fanoosActive
                        ? "bg-[#E8B45B] border-[#F4EBDD] text-[#141E30] ring-2 ring-[#E8B45B]/45"
                        : "bg-[#141E30]/92 border-[#E8B45B]/50 text-[#F4EBDD]"
                    } ${pressedTouchBtn === "fanoos" ? "scale-95 brightness-110" : ""}`}
                    aria-label="Turn Lamp on or off"
                  >
                    <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span>Lamp</span>
                  </button>
                  <button
                    type="button"
                    onPointerDown={(e) =>
                      handleTouchActionDown("pocket", () => onTriggerAction("pocket"), e)
                    }
                    onPointerUp={(e) => releaseTouchButton("pocket", e)}
                    onPointerCancel={(e) => releaseTouchButton("pocket", e)}
                    onLostPointerCapture={(e) => releaseTouchButton("pocket", e)}
                    onContextMenu={(e) => e.preventDefault()}
                    className={`min-w-[44px] min-h-[44px] [@media(max-height:480px)]:min-h-[40px] px-2 sm:px-3 rounded-xl border text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1 sm:gap-1.5 touch-none select-none cursor-pointer transition-transform active:scale-95 shadow-md ${
                      isSwing
                        ? "bg-[#E8B45B] border-[#F4EBDD] text-[#141E30] ring-2 ring-[#E8B45B]/45"
                        : "bg-[#141E30]/92 border-[#E8B45B]/50 text-[#F4EBDD]"
                    } ${pressedTouchBtn === "pocket" ? "scale-95 brightness-110" : ""}`}
                    aria-label={isSwing ? "Swing on Rope" : "Toss Chime Pebble"}
                  >
                    {isSwing ? (
                      <Anchor className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E8B45B] shrink-0" />
                    )}
                    <span>{hud?.pocketLabel || "Pebble"}</span>
                  </button>
                </div>

                <div className="flex items-center gap-1 sm:gap-2 rounded-2xl bg-[#141E30]/92 border border-[#E8B45B]/45 p-1 sm:p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
                  <button
                    type="button"
                    onPointerDown={(e) =>
                      handleTouchActionDown("dash", () => onTriggerAction("dash"), e)
                    }
                    onPointerUp={(e) => releaseTouchButton("dash", e)}
                    onPointerCancel={(e) => releaseTouchButton("dash", e)}
                    onLostPointerCapture={(e) => releaseTouchButton("dash", e)}
                    onContextMenu={(e) => e.preventDefault()}
                    className={`min-w-[48px] min-h-[46px] [@media(max-height:480px)]:min-h-[42px] sm:min-w-[64px] sm:min-h-[52px] px-2 sm:px-3.5 rounded-xl bg-[#C56B4B] text-[#F4EBDD] text-[11px] sm:text-sm font-bold flex items-center justify-center gap-1 sm:gap-1.5 touch-none select-none cursor-pointer whitespace-nowrap transition-transform active:scale-95 ${
                      pressedTouchBtn === "dash" ? "scale-95 ring-2 ring-[#FFE59E]" : ""
                    }`}
                    aria-label="Dash"
                  >
                    <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span>Dash</span>
                  </button>
                  <button
                    type="button"
                    onPointerDown={(e) =>
                      handleTouchActionDown("jump", () => onTriggerAction("jump"), e)
                    }
                    onPointerUp={(e) => releaseTouchButton("jump", e)}
                    onPointerCancel={(e) => releaseTouchButton("jump", e)}
                    onLostPointerCapture={(e) => releaseTouchButton("jump", e)}
                    onContextMenu={(e) => e.preventDefault()}
                    className={`min-w-[48px] min-h-[46px] [@media(max-height:480px)]:min-h-[42px] sm:min-w-[64px] sm:min-h-[52px] px-2 sm:px-3.5 rounded-xl bg-[#3E7180] text-[#F4EBDD] text-[11px] sm:text-sm font-bold flex items-center justify-center gap-1 sm:gap-1.5 touch-none select-none cursor-pointer whitespace-nowrap transition-transform active:scale-95 ${
                      pressedTouchBtn === "jump" ? "scale-95 ring-2 ring-[#FFE59E]" : ""
                    }`}
                    aria-label="Hop"
                  >
                    <ArrowUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span>Hop</span>
                  </button>
                  <button
                    type="button"
                    onPointerDown={(e) =>
                      handleTouchActionDown("interact", () => onTriggerAction("interact"), e)
                    }
                    onPointerUp={(e) => releaseTouchButton("interact", e)}
                    onPointerCancel={(e) => releaseTouchButton("interact", e)}
                    onLostPointerCapture={(e) => releaseTouchButton("interact", e)}
                    onContextMenu={(e) => e.preventDefault()}
                    className={`min-w-[52px] min-h-[46px] [@media(max-height:480px)]:min-h-[42px] sm:min-w-[68px] sm:min-h-[52px] px-2.5 sm:px-4 rounded-xl text-[11px] sm:text-sm font-bold flex items-center justify-center gap-1 sm:gap-1.5 touch-none select-none cursor-pointer whitespace-nowrap transition-all active:scale-95 ${
                      hud?.interactVerb
                        ? "bg-[#E8B45B] text-[#141E30] ring-2 ring-[#F4EBDD]"
                        : "bg-[#1E3046] text-[#DFC498] border border-[#E8B45B]/45"
                    } ${pressedTouchBtn === "interact" ? "scale-95 brightness-110" : ""}`}
                    aria-label={hud?.interactVerb || "Use"}
                  >
                    <Hand className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span>{hud?.interactVerb || "Use"}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {showControls && !touchControls && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#F4EBDD]/85 bg-[#141E30]/82 rounded-lg px-3 py-1">
            <span>
              Move: WASD/Arrows · Sneak: Shift · Hop: Space · Dash: C · Use: E · Lamp: F · Pebble/Swing: Q · Atlas: M · Help: H
            </span>
            <span className="font-mono text-[#E8B45B]">
              {hud?.levelName ? `${hud.levelName} · ` : ""}
              {hud?.zoneName ? `${hud.zoneName} · ` : ""}
              {hud?.missionTitle || "Gulzar Village"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
});

export default GameplayHUD;
