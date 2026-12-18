import { useCallback, useEffect, useRef, useState } from "react";
import Phaser from "phaser";
import { RotateCcw, Home, HeartCrack } from "lucide-react";
import { BazaarScene } from "../game/BazaarScene.js";
import { voiceManager } from "../game/voiceManager.js";
import { computeMaxLivesForProgress, getMissionById } from "../data/gameData.js";
import { shouldEnableTouchControls } from "../hooks/usePWA.js";
import {
  fetchRewardsConfig,
  useRescueKeyOnServer,
  completeRewardedAdBonus,
} from "../services/apiClient.js";
import GameplayHUD, { GameplayTopNav } from "./GameplayHUD.jsx";
import HelpGuideModal from "./HelpGuideModal.jsx";
import TruckArtPuzzleModal from "./TruckArtPuzzleModal.jsx";

export default function GameView({
  missionId,
  difficulty,
  saveData,
  currentUser = null,
  onSyncServerSave = null,
  entrySpawn = null,
  restartSeed,
  isPaused,
  onTogglePause,
  onOpenAtlas,
  onOpenJournal,
  onUpdateSettings,
  onSaveCheckpoint,
  onMissionComplete,
  onRegionTransition,
  onOptionalChallengeComplete,
  continuesRemaining = 0,
  onContinueCheckpoint,
  onRetryMission,
  onExitToMenu,
  onAchievementUnlocked,
  sceneRefOut,
  achievementToast,
}) {
  const containerRef = useRef(null);
  const gameRef = useRef(null);
  const sceneRef = useRef(null);
  const missionMeta = getMissionById(missionId);
  const initialMaxLives = computeMaxLivesForProgress({
    levelId: missionMeta.levelId,
    completedMissions: saveData?.completedMissions || [],
    freeRoamFestival: Boolean(saveData?.freeRoamFestival),
    unlockedAchievements: saveData?.unlockedAchievements || [],
    claimedAchievementRewards: saveData?.claimedAchievementRewards || [],
  });
  const [hud, setHud] = useState({
    missionId,
    levelId: missionMeta.levelId,
    levelName: "",
    missionTitle: `Mission ${missionMeta.id}: ${missionMeta.title}`,
    levelMissions: [],
    timeOfDay: missionMeta.timeOfDay || "afternoon",
    timeLabel: missionMeta.timeLabel || "Daytime",
    zoneName: "",
    zoneSubtitle: "",
    difficulty,
    coins: saveData?.coins || 0,
    lanternsRecovered: saveData?.recoveredLanterns?.length || 0,
    lanternsTotal: 18,
    missionLanternsDone: 0,
    missionLanternsTotal: missionMeta.lanternIds?.length || 1,
    optionalDone: 0,
    optionalTotal: 2,
    totalOptionalDone: saveData?.completedOptionalChallenges?.length || 0,
    freeRoamFestival: Boolean(saveData?.freeRoamFestival),
    tideState: "",
    isHiding: false,
    isSwimming: false,
    insideBuildingName: "",
    fanoosActive: false,
    pebbleReady: true,
    dashReady: true,
    pocketMode: "pebble",
    pocketLabel: "Pebble",
    cluesFound: 0,
    cluesTotal: 2,
    fragmentsFound: saveData?.collectedFragments?.length || 0,
    fragmentsTotal: 18,
    activeObjective: "",
    checkpointName: "Start of Area",
    upgrades: saveData?.unlockedUpgrades || [],
    ridingBicycle: false,
    lives: initialMaxLives,
    maxLives: initialMaxLives,
    rescueKeys: saveData?.rescueKeys || 0,
    companionMode: saveData?.companionMode || "companion",
    stuckHintActive: false,
  });
  const [conversation, setConversation] = useState(null);
  const [lastConversation, setLastConversation] = useState(null);
  const [lineIndex, setLineIndex] = useState(0);
  const [textHidden, setTextHidden] = useState(false);
  const textHiddenRef = useRef(false);
  const [voicePlaying, setVoicePlaying] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);
  const [voiceMode, setVoiceMode] = useState(() => voiceManager.getEngineStatus().mode);
  const [failedState, setFailedState] = useState(null);
  const [sceneLoading, setSceneLoading] = useState(true);
  const [helpOpen, setHelpOpen] = useState(false);
  const [activePuzzle, setActivePuzzle] = useState(null);
  const [guidanceSnapshot, setGuidanceSnapshot] = useState(null);
  const [helpBusy, setHelpBusy] = useState(false);
  const [helpError, setHelpError] = useState("");
  const [helpStatus, setHelpStatus] = useState("");
  const [rewardsConfig, setRewardsConfig] = useState({
    adsEnabled: false,
    status: "not_connected",
    unavailableReason:
      "Rewarded ads are not connected yet. Play missions or earn badges to collect Rescue Keys.",
  });

  const companionEnabled =
    saveData?.companionEnabled !== false &&
    saveData?.companionMode !== "solo" &&
    saveData?.settings?.companionMode !== "solo";
  const resolvedCompanionMode = companionEnabled ? "companion" : "solo";

  const latestPropsRef = useRef({
    missionId,
    difficulty,
    entrySpawn,
    saveData,
    companionEnabled,
  });
  const lineIndexRef = useRef(lineIndex);
  useEffect(() => {
    lineIndexRef.current = lineIndex;
  }, [lineIndex]);

  const callbacksRef = useRef({
    onTogglePause,
    onOpenAtlas,
    onOpenJournal,
    onSaveCheckpoint,
    onMissionComplete,
    onRegionTransition,
    onOptionalChallengeComplete,
    onAchievementUnlocked,
  });

  useEffect(() => {
    callbacksRef.current = {
      onTogglePause,
      onOpenAtlas,
      onOpenJournal,
      onSaveCheckpoint,
      onMissionComplete,
      onRegionTransition,
      onOptionalChallengeComplete,
      onAchievementUnlocked,
    };
  }, [
    onTogglePause,
    onOpenAtlas,
    onOpenJournal,
    onSaveCheckpoint,
    onMissionComplete,
    onRegionTransition,
    onOptionalChallengeComplete,
    onAchievementUnlocked,
  ]);

  latestPropsRef.current = {
    missionId,
    difficulty,
    entrySpawn,
    saveData,
    companionEnabled,
  };

  useEffect(() => {
    const activeLine = conversation?.lines?.[lineIndex] || null;
    if (!activeLine || isPaused || failedState) {
      voiceManager.stop();
      setVoicePlaying(false);
      return undefined;
    }

    sceneRef.current?.onDialogueLineChanged?.(activeLine);

    voiceManager.configure({
      ...(saveData?.settings || {}),
      companionEnabled,
      companionMode: resolvedCompanionMode,
    });
    const status = voiceManager.speakLine(activeLine, {
      onStart: (mode) => {
        setVoiceMode(mode);
        setVoicePlaying(mode !== "text-only");
      },
      onComplete: () => {
        setVoicePlaying(false);
        if (textHiddenRef.current) {
          const finishedId = conversation.id;
          textHiddenRef.current = false;
          setTextHidden(false);
          setConversation(null);
          setLineIndex(0);
          sceneRef.current?.handleConversationEnded?.(finishedId);
          return;
        }
        if (lineIndex + 1 < conversation.lines.length) {
          setLineIndex((prev) => prev + 1);
        } else {
          const finishedId = conversation.id;
          setConversation(null);
          setLineIndex(0);
          sceneRef.current?.handleConversationEnded?.(finishedId);
        }
      },
    });
    setVoiceMode(status.mode);
    setVoicePlaying(status.mode !== "text-only");

    return () => {
      voiceManager.stop();
      setVoicePlaying(false);
    };
    // Intentionally omit textHidden and voiceMuted here so Skip Text NEVER stops/restarts active speech
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    conversation,
    lineIndex,
    isPaused,
    failedState,
    replayNonce,
    companionEnabled,
    resolvedCompanionMode,
  ]);

  const handleReplayConversation = useCallback(() => {
    const target = conversation || lastConversation;
    if (!target?.lines?.length) return;
    textHiddenRef.current = false;
    setTextHidden(false);
    if (!conversation) {
      setConversation(target);
      setLineIndex(0);
    }
    setReplayNonce((n) => n + 1);
  }, [conversation, lastConversation]);

  const openHelpGuide = useCallback(() => {
    const snap = sceneRef.current?.getGuidanceSnapshot?.();
    if (!snap) return;
    setGuidanceSnapshot(snap);
    setHelpError("");
    setHelpStatus("");
    setHelpOpen(true);
  }, []);

  const openHelpGuideRef = useRef(openHelpGuide);
  useEffect(() => {
    openHelpGuideRef.current = openHelpGuide;
  }, [openHelpGuide]);

  useEffect(() => {
    let cancelled = false;
    fetchRewardsConfig()
      .then((cfg) => {
        if (!cancelled && cfg) setRewardsConfig(cfg);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
      if (helpOpen && e.key === "Escape") {
        e.preventDefault();
        setHelpOpen(false);
        return;
      }
      if (isPaused || failedState || helpOpen) return;
      if (e.key === "r" || e.key === "R") {
        handleReplayConversation();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isPaused, failedState, helpOpen, handleReplayConversation]);

  const buildSceneCallbacks = useCallback(
    () => ({
      onSceneReady: () => setSceneLoading(false),
      onHudUpdate: (state) => setHud(state),
      onConversation: (conv) => {
        if (conv?.lines?.length) {
          const isSolo =
            sceneRef.current?.companionMode === "solo" || !latestPropsRef.current.companionEnabled;
          const filtered = isSolo
            ? conv.lines.filter((l) => l.speaker !== "Miko")
            : conv.lines;
          if (!filtered.length) return;
          const cleanConv = { ...conv, lines: filtered };
          textHiddenRef.current = false;
          setTextHidden(false);
          setConversation(cleanConv);
          setLastConversation(cleanConv);
          setLineIndex(0);
        }
      },
      onTogglePause: () => callbacksRef.current.onTogglePause?.(),
      onOpenAtlas: () => callbacksRef.current.onOpenAtlas?.(),
      onOpenJournal: () => callbacksRef.current.onOpenJournal?.(),
      onOpenHelp: () => openHelpGuideRef.current?.(),
      onOpenPuzzleModal: (payload) => setActivePuzzle(payload || null),
      onSaveCheckpoint: (patch) => callbacksRef.current.onSaveCheckpoint?.(patch),
      onMissionComplete: (summary) => callbacksRef.current.onMissionComplete?.(summary),
      onRegionTransition: (info) => callbacksRef.current.onRegionTransition?.(info),
      onOptionalChallengeComplete: (info) =>
        callbacksRef.current.onOptionalChallengeComplete?.(info),
      onMissionFailed: (info) => {
        voiceManager.stop();
        setVoicePlaying(false);
        textHiddenRef.current = false;
        setTextHidden(false);
        setConversation(null);
        setHelpOpen(false);
        setActivePuzzle(null);
        setFailedState(info || { reason: "Out of hearts." });
      },
      onAchievementUnlocked: (id) => callbacksRef.current.onAchievementUnlocked?.(id),
    }),
    []
  );

  // Create persistent Phaser.Game once per GameView mount (preserves WebGL context & cached textures/anims)
  useEffect(() => {
    if (!containerRef.current) return undefined;
    setSceneLoading(true);
    setFailedState(null);
    setHelpOpen(false);

    const initData = latestPropsRef.current;
    const scene = new BazaarScene({
      missionId: initData.missionId,
      difficultyId: initData.difficulty,
      entrySpawn: initData.entrySpawn,
      saveSnapshot: initData.saveData,
      callbacks: buildSceneCallbacks(),
    });
    sceneRef.current = scene;
    if (sceneRefOut) sceneRefOut.current = scene;

    const containerEl = containerRef.current;
    const initW = Math.max(300, Math.round(containerEl.clientWidth || window.innerWidth || 1280));
    const initH = Math.max(220, Math.round(containerEl.clientHeight || window.innerHeight || 720));

    const config = {
      type: Phaser.AUTO,
      parent: containerEl,
      width: initW,
      height: initH,
      backgroundColor: "#141E30",
      scale: {
        mode: Phaser.Scale.RESIZE,
        width: initW,
        height: initH,
      },
      physics: {
        default: "arcade",
        arcade: {
          gravity: { y: 0 },
          debug: false,
        },
      },
      scene: [scene],
    };

    const game = new Phaser.Game(config);
    gameRef.current = game;
    if (game?.canvas) {
      game.canvas.style.touchAction = "none";
    }
    containerEl.focus?.({ preventScroll: true });

    const syncGameSize = () => {
      if (!containerRef.current || !gameRef.current?.scale) return;
      const w = Math.round(containerRef.current.clientWidth || 0);
      const h = Math.round(containerRef.current.clientHeight || 0);
      if (w >= 120 && h >= 120) {
        gameRef.current.scale.resize(w, h);
      }
    };

    const rafId = requestAnimationFrame(syncGameSize);
    let ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => syncGameSize());
      ro.observe(containerEl);
    }
    window.addEventListener("resize", syncGameSize);

    return () => {
      cancelAnimationFrame(rafId);
      voiceManager.stop();
      if (ro) ro.disconnect();
      window.removeEventListener("resize", syncGameSize);
      if (sceneRefOut) sceneRefOut.current = null;
      sceneRef.current = null;
      game.destroy(true);
      gameRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fast scene restart when mission, difficulty, or restartSeed changes without destroying Phaser.Game
  const lastLaunchSigRef = useRef(null);
  useEffect(() => {
    const sig = `${missionId}|${difficulty}|${restartSeed}`;
    if (lastLaunchSigRef.current === null) {
      lastLaunchSigRef.current = sig;
      return;
    }
    if (lastLaunchSigRef.current === sig) return;
    lastLaunchSigRef.current = sig;

    voiceManager.stop();
    setVoicePlaying(false);
    textHiddenRef.current = false;
    setTextHidden(false);
    setConversation(null);
    setLastConversation(null);
    setLineIndex(0);
    setFailedState(null);
    setHelpOpen(false);
    setActivePuzzle(null);
    setSceneLoading(true);

    const scene = sceneRef.current;
    if (scene?.scene) {
      scene.scene.restart({
        missionId,
        difficultyId: difficulty,
        entrySpawn,
        saveSnapshot: saveData,
        callbacks: buildSceneCallbacks(),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [missionId, difficulty, restartSeed, buildSceneCallbacks]);

  useEffect(() => {
    const shouldPause = isPaused || Boolean(failedState) || helpOpen || Boolean(activePuzzle);
    sceneRef.current?.setPaused?.(shouldPause);
    if (!shouldPause) {
      containerRef.current?.focus?.({ preventScroll: true });
      const rafId = requestAnimationFrame(() => {
        containerRef.current?.focus?.({ preventScroll: true });
      });
      return () => cancelAnimationFrame(rafId);
    }
    return undefined;
  }, [isPaused, failedState, helpOpen, activePuzzle]);

  useEffect(() => {
    sceneRef.current?.setCompanionMode?.(resolvedCompanionMode);
    sceneRef.current?.setSettings?.(saveData?.settings || {});
    voiceManager.configure({
      ...(saveData?.settings || {}),
      companionEnabled,
      companionMode: resolvedCompanionMode,
    });
    if (
      saveData?.settings?.muted ||
      saveData?.settings?.voiceMuted ||
      saveData?.settings?.textOnlyDialogue
    ) {
      setVoicePlaying(false);
      setVoiceMode("text-only");
    }
    if (!companionEnabled) {
      // Immediately strip any currently playing or queued Miko lines
      setConversation((prev) => {
        if (!prev?.lines?.length) return prev;
        const activeSpeaker = prev.lines[lineIndexRef.current]?.speaker;
        if (activeSpeaker === "Miko") {
          voiceManager.stop();
          setVoicePlaying(false);
        }
        const remaining = prev.lines.filter((l) => l.speaker !== "Miko");
        if (!remaining.length) {
          textHiddenRef.current = false;
          setTextHidden(false);
          sceneRef.current?.handleConversationEnded?.(prev.id);
          return null;
        }
        return { ...prev, lines: remaining };
      });
      setLastConversation((prev) => {
        if (!prev?.lines?.length) return prev;
        const remaining = prev.lines.filter((l) => l.speaker !== "Miko");
        return remaining.length ? { ...prev, lines: remaining } : null;
      });
    }
  }, [resolvedCompanionMode, companionEnabled, saveData?.settings]);

  const handleTriggerAction = (action) => {
    if (action === "hint") {
      openHelpGuide();
      return;
    }
    sceneRef.current?.triggerActionOnce?.(action);
  };

  const handleRevealHintTier = (tier) => {
    const nextSnap = sceneRef.current?.revealHintTier?.(tier);
    if (nextSnap) setGuidanceSnapshot(nextSnap);
  };

  const handleUseRescueKey = async (obstacleId) => {
    setHelpBusy(true);
    setHelpError("");
    setHelpStatus("");
    try {
      const res = sceneRef.current?.useRescueKeyOnCurrentObstacle?.(obstacleId);
      if (!res?.ok) {
        setHelpError(res?.error || "Could not use Rescue Key right now.");
        return;
      }
      if (res.guidance) setGuidanceSnapshot(res.guidance);
      setHelpStatus("Rescue Key used! Moved cleanly to the next step.");

      if (currentUser) {
        try {
          const srv = await useRescueKeyOnServer({ missionId, obstacleId });
          if (srv?.save) onSyncServerSave?.(srv.save);
        } catch (err) {
          setHelpError(err?.message || "Could not update Rescue Key on server.");
        }
      }
    } finally {
      setHelpBusy(false);
    }
  };

  const handleRequestAdReward = async (rewardChoice) => {
    if (!rewardsConfig?.adsEnabled) {
      setHelpError(
        rewardsConfig?.unavailableReason ||
          "Bonus video ads are not ready yet. Play missions or earn badges to collect Rescue Keys."
      );
      return;
    }
    setHelpBusy(true);
    setHelpError("");
    setHelpStatus("");
    try {
      const res = await completeRewardedAdBonus({
        rewardChoice,
        missionId,
        lives: hud?.lives,
        maxLives: hud?.maxLives,
      });
      if (res?.ok) {
        const applied = sceneRef.current?.applyRewardedBonus?.({ rewardChoice, missionId });
        if (applied?.guidance) setGuidanceSnapshot(applied.guidance);
        if (res.save) onSyncServerSave?.(res.save);
        setHelpStatus("Bonus reward added!");
      }
    } catch (err) {
      setHelpError(err?.message || "Could not check this ad bonus.");
    } finally {
      setHelpBusy(false);
    }
  };

  const handleVirtualInput = (control, active) => {
    sceneRef.current?.setVirtualInput?.(control, active);
  };

  const handleVirtualStick = (nx, ny) => {
    sceneRef.current?.setVirtualStick?.(nx, ny);
  };

  const handleNextLine = () => {
    if (!conversation?.lines?.length) return;
    voiceManager.stop();
    setVoicePlaying(false);
    if (lineIndex + 1 < conversation.lines.length) {
      setLineIndex((prev) => prev + 1);
    } else {
      const finishedId = conversation.id;
      textHiddenRef.current = false;
      setTextHidden(false);
      setConversation(null);
      setLineIndex(0);
      sceneRef.current?.handleConversationEnded?.(finishedId);
    }
  };

  // Control 1: Skip Text — hides written text immediately, lets current voice finish naturally!
  const handleSkipText = () => {
    if (!conversation?.lines?.length) return;
    const isCurrentlySpeaking =
      voicePlaying || voiceManager.isSpeaking();
    if (!isCurrentlySpeaking) {
      const finishedId = conversation.id;
      textHiddenRef.current = false;
      setTextHidden(false);
      setConversation(null);
      setLineIndex(0);
      sceneRef.current?.handleConversationEnded?.(finishedId);
      return;
    }
    textHiddenRef.current = true;
    setTextHidden(true);
  };

  // Control 2: Skip Voice — stops spoken audio immediately without hiding written dialogue text!
  const handleSkipVoice = () => {
    voiceManager.stop();
    setVoicePlaying(false);
    if (textHiddenRef.current) {
      const finishedId = conversation?.id;
      textHiddenRef.current = false;
      setTextHidden(false);
      setConversation(null);
      setLineIndex(0);
      if (finishedId) {
        sceneRef.current?.handleConversationEnded?.(finishedId);
      }
    }
  };

  // Control 3: Skip Entire Dialogue — closes both written dialogue AND spoken voice immediately!
  const handleDismissConversation = () => {
    const finishedId = conversation?.id;
    voiceManager.stop();
    setVoicePlaying(false);
    textHiddenRef.current = false;
    setTextHidden(false);
    setConversation(null);
    setLineIndex(0);
    if (finishedId) {
      sceneRef.current?.handleConversationEnded?.(finishedId);
    }
  };

  // Control 4: Voice On/Off toggle accessible cleanly from HUD and Dialogue box
  const handleToggleVoice = () => {
    const cur = saveData?.settings || {};
    const currentlyOff = Boolean(cur.voiceMuted || cur.textOnlyDialogue);
    onUpdateSettings?.({
      ...cur,
      voiceMuted: !currentlyOff,
      textOnlyDialogue: false,
    });
  };

  const returnFocusToGame = useCallback(() => {
    const active = document.activeElement;
    if (active && active !== containerRef.current && typeof active.blur === "function") {
      active.blur();
    }
    containerRef.current?.focus?.({ preventScroll: true });
  }, []);

  const touchControlsEnabled = shouldEnableTouchControls(saveData?.settings?.touchControls);

  return (
    <div className="relative w-full h-[100dvh] flex flex-col bg-[#141E30] overflow-hidden">
      <GameplayTopNav
        hud={hud}
        settings={saveData?.settings}
        onTriggerAction={handleTriggerAction}
        onOpenAtlas={onOpenAtlas}
        onOpenJournal={onOpenJournal}
        onSelectMissionFocus={(mId) => sceneRef.current?.setActiveMissionFocus?.(mId)}
        onToggleVoice={handleToggleVoice}
        onToggleMute={() => {
          const cur = saveData?.settings || {};
          onUpdateSettings?.({ ...cur, muted: !cur.muted });
        }}
        onTogglePause={onTogglePause}
        onReturnFocus={returnFocusToGame}
      />

      <div className="game-touch-surface relative flex-1 min-h-0 w-full overflow-hidden select-none">
        <div
          ref={containerRef}
          tabIndex={0}
          onPointerDown={() => containerRef.current?.focus?.({ preventScroll: true })}
          className="w-full h-full outline-none"
        />
        {sceneLoading && (
          <div className="absolute inset-0 z-30 bg-[#141E30]/92 flex flex-col items-center justify-center gap-3 pointer-events-auto">
            <div className="w-10 h-10 rounded-full border-3 border-[#E8B45B]/30 border-t-[#E8B45B] animate-spin" />
            <div className="text-center px-4">
              <p className="text-sm sm:text-base font-display text-[#FFE59E] tracking-wide">
                Preparing Mission {missionMeta.id}: {missionMeta.title}
              </p>
              <p className="text-xs text-[#EAD4B0]/80 mt-0.5">
                Loading area scenery &amp; characters...
              </p>
            </div>
          </div>
        )}
        <GameplayHUD
          hud={hud}
          conversation={conversation}
          lineIndex={lineIndex}
          textHidden={textHidden}
          voicePlaying={voicePlaying}
          voiceMode={voiceMode}
          canReplay={Boolean(conversation || lastConversation)}
          onReplayConversation={handleReplayConversation}
          onNextLine={handleNextLine}
          onSkipText={handleSkipText}
          onSkipVoice={handleSkipVoice}
          onDismissConversation={handleDismissConversation}
          onToggleVoice={handleToggleVoice}
          onTriggerAction={handleTriggerAction}
          onVirtualInput={handleVirtualInput}
          onVirtualStick={handleVirtualStick}
          onReturnFocus={returnFocusToGame}
          settings={saveData?.settings}
          showControls={saveData?.settings?.showControls ?? true}
          touchControls={touchControlsEnabled}
          achievementToast={achievementToast}
        />
      </div>

      {failedState && (
        <div
          className="fixed inset-0 z-50 bg-[#141E30]/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Mission Failed"
        >
          <div className="w-full max-w-md bg-[#F4EBDD] text-[#141E30] border-2 border-[#C56B4B] rounded-2xl shadow-2xl overflow-hidden animate-jurni-enter">
            <div className="bg-[#141E30] text-[#F4EBDD] px-6 py-4 border-b border-[#C56B4B]/60 flex items-center gap-3">
              <HeartCrack className="w-6 h-6 text-[#C56B4B] shrink-0" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#E8B45B]">
                  Out of Hearts
                </p>
                <h2 className="font-display text-xl font-bold">Try Again Safely</h2>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-[#2A1E17] font-medium leading-relaxed">
                {failedState.reason || "You ran out of hearts during this mission."}
              </p>

              <div className="rounded-xl bg-[#EAD4B0]/65 border border-[#A67C4B]/45 px-3.5 py-2.5 text-xs space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#5C3D28]">Save Point</span>
                  <span className="font-bold text-[#141E30]">
                    {failedState.checkpointReached
                      ? failedState.checkpointName || "Saved Point"
                      : "None Reached Yet"}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#5C3D28]">Save Point Tries Left</span>
                  <span className="font-mono font-bold text-[#141E30]">
                    {continuesRemaining}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setFailedState(null);
                    onExitToMenu?.();
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#1E3046]/25 text-xs font-semibold text-[#141E30] hover:bg-[#EAD4B0] cursor-pointer whitespace-nowrap"
                >
                  <Home className="w-4 h-4" />
                  <span>Main Menu</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setFailedState(null);
                    onRetryMission?.();
                  }}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    failedState.checkpointReached && continuesRemaining > 0
                      ? "bg-[#3E7180] text-[#F4EBDD] hover:bg-[#1E3046]"
                      : "bg-[#141E30] text-[#E8B45B] hover:bg-[#C56B4B] hover:text-[#F4EBDD] shadow-md"
                  }`}
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Restart Mission</span>
                </button>

                {failedState.checkpointReached && continuesRemaining > 0 && onContinueCheckpoint && (
                  <button
                    type="button"
                    onClick={() => {
                      setFailedState(null);
                      onContinueCheckpoint();
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#141E30] text-[#E8B45B] text-xs font-bold hover:bg-[#C56B4B] hover:text-[#F4EBDD] transition-colors cursor-pointer whitespace-nowrap shadow-md"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Start from Save Point</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      {helpOpen && guidanceSnapshot && (
        <HelpGuideModal
          guidance={guidanceSnapshot}
          rewardsConfig={rewardsConfig}
          busy={helpBusy}
          errorMessage={helpError}
          statusMessage={helpStatus}
          onRevealHintTier={handleRevealHintTier}
          onUseRescueKey={handleUseRescueKey}
          onRequestAdReward={handleRequestAdReward}
          onClose={() => {
            setHelpOpen(false);
            returnFocusToGame();
          }}
        />
      )}
      {activePuzzle && (
        <TruckArtPuzzleModal
          title={activePuzzle.title}
          subtitle={activePuzzle.subtitle}
          onComplete={() => {
            const taskId = activePuzzle.taskId;
            setActivePuzzle(null);
            if (taskId) {
              sceneRef.current?.completeCustomPuzzle?.(taskId);
            }
            returnFocusToGame();
          }}
          onClose={() => {
            setActivePuzzle(null);
            returnFocusToGame();
          }}
        />
      )}
    </div>
  );
}
