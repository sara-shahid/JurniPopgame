import { useState } from "react";
import {
  ArrowRight,
  Award,
  Home,
  RotateCcw,
  BookOpen,
  Compass,
  Sparkles,
  Trophy,
  Heart,
  Clock,
  Footprints,
  KeyRound,
  Star,
  CheckCircle2,
  Coins,
} from "lucide-react";
import {
  ASSETS,
  CLUES,
  DIFFICULTIES,
  LANTERNS,
  computeMaxLivesForProgress,
  getLevelById,
  getMissionById,
} from "../data/gameData.js";

function CompletionPortrait({ src, alt }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-20 h-24 rounded-lg bg-[#EAD4B0] border-2 border-[#E8B45B] flex items-center justify-center shrink-0">
        <Compass className="w-7 h-7 text-[#141E30]" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-20 h-24 rounded-lg object-cover object-top border-2 border-[#E8B45B] shrink-0 shadow-md"
    />
  );
}

function fmtSec(sec) {
  if (!sec) return "--";
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function CompletionModal({
  missionId,
  difficulty,
  companionMode = "companion",
  coins = 0,
  missionCoinsEarned = 0,
  elapsedSeconds = 0,
  livesRemaining = 3,
  maxLives,
  scoreResult = null,
  newlyCompletedChallenges = [],
  recoveredLanterns = [],
  collectedClues = [],
  collectedFragments = [],
  grantedUpgrade = null,
  rescueKeyAwarded = 0,
  rescueKeys = 0,
  freeRoamFestival = false,
  unlockedAchievements = [],
  claimedAchievementRewards = [],
  onNextMission,
  onKeepExploring,
  onOpenAtlas,
  onReplayMission,
  onOpenJournal,
  onOpenLeaderboard,
  onReturnTitle,
}) {
  const isFinalComplete = missionId >= 18;
  const mission = getMissionById(missionId);
  const level = getLevelById(mission.levelId);
  const diffLabel = DIFFICULTIES[difficulty]?.label || "Medium";
  const showHeroPortrait = isFinalComplete || companionMode === "solo";
  const resolvedMaxLives =
    maxLives ??
    scoreResult?.maxLives ??
    computeMaxLivesForProgress({
      levelId: mission.levelId,
      freeRoamFestival: Boolean(freeRoamFestival || isFinalComplete),
      unlockedAchievements,
      claimedAchievementRewards,
    });

  const summaryStory = {
    1: "You dodged busy market carts and pushed the Tea & Sugar Box onto its mark. Then you delivered both food baskets and rang the Square Market Bell!",
    2: "You slipped through Olive Grove using bush cover to gather both missing paint patterns. Every painted tile on Gulzar's Truck-Art Arch now stands upright and bright!",
    3: "You rode the Teal Village Bike through the morning rush with the Clinic Medicine Box. Riverside Clinic received the medicine right on time!",
    4: "You untangled all 3 stuck kites along the hillside path. Then you flew the Yellow Kite through 3 Breeze Rings and rang the Terrace Chime Post!",
    5: "You watched the Wind Vanes and spun Hill Windmills #1, #2, and #3 in order. You flew the Red Kite through 3 ridge rings, warned both hikers, and raised the Safe Flag!",
    6: "You flew through Race Gates #1, #2, and #3 before the timer ran out. Inside the Wood Yard, you freed the songbirds, found the Fake Wood Book, and unlocked Swimming!",
    7: "You rode moving Giant Lily Pads and swam across the canal to seal both broken banks. With the Ferry Rope tied, both winches locked the North Bridge!",
    8: "You rescued all 3 ducklings to the Lotus Nest and turned the West Canal Water Gate. After blooming 3 Night-Lotus buds, you shut the dirty pipe and opened the Clean Water Gate!",
    9: "You opened the East Canal Water Gate and watered all 3 Mango Watering Channels green. Using gentle pebbles near clover, you guided both wild boars and opened Sunset Pier!",
    10: "You checked the Water Depth Post and waited on dry middle sand between big waves. Then you checked the Sea Safety Marker and lit the Storm Warning Light!",
    11: "You kept the beach dark by turning off all 3 bright Beach Lights and keeping your Lamp off near nests. All 3 baby sea turtle groups reached the ocean safely!",
    12: "You crossed the East Sea Path at Low Tide before the rising wave returned. Inside Cove Storehouse, you found the Stolen Boat List and rang the Harbor Warning Bell!",
    13: "You warmed up at fire pots and steered safely across smooth pond ice away from cracked slabs. You pushed the Supply Sled to the lodge and lit the Lodge Lamp!",
    14: "You watched the glowing Snowball Chutes and ducked inside Stone Shelters as snowballs rolled past. Then you closed the Snow Cliff Gate, turned the Hot-Water Tap, and melted Crystal Cave open!",
    15: "You grabbed the Warmth Pack from Crystal Cave's hidden room and sheltered from ridge snowballs and wind. Then you fixed the Sky-Lift Machine in 3 steps and pulled the Sky Lift Switch!",
    16: "You swung across the sky moat and aimed both Sun Mirrors into the Light Target to lower the Sky Bridge. Then you walked Elder Tariq safely into the Clinic!",
    17: "You turned off the Power Switch before crossing the sparking puddle to warn the West Shelter Family. Riding Floating Sky Platforms, you cleared the Water Drain, placed the Roof Weight, and rang the Terrace Alert!",
    18: "Through storm lightning and strong winds, you lit all 3 Summit Sky Lamps and rang the Summit Bell. You aimed both Summit Sun Mirrors and lit the Grand Festival Wheel!",
  };
  const starsEarned = Math.max(1, Math.min(3, Number(scoreResult?.starsEarned || 1)));
  const starReasons = scoreResult?.starReasons || {
    completionStar: true,
    speedStar: false,
    skillStar: false,
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#141E30]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      data-testid="mission-completion-modal"
      aria-label={isFinalComplete ? "Mission Complete: Festival of Lights" : "Mission Complete"}
    >
      <div className="w-full max-w-2xl max-h-[92dvh] flex flex-col overflow-hidden bg-[#F4EBDD] text-[#141E30] border-2 border-[#E8B45B]/85 rounded-2xl shadow-2xl animate-jurni-enter">
        <div className="shrink-0 bg-gradient-to-r from-[#141E30] via-[#1C2C46] to-[#141E30] text-[#F4EBDD] px-4 sm:px-6 py-3 sm:py-4 border-b-2 border-[#E8B45B]/60 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#E8B45B]/20 border border-[#E8B45B]/70 text-[#FFE59E] shrink-0">
              <Trophy className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-base sm:text-lg font-extrabold tracking-wide text-[#FFE59E] leading-tight">
                {isFinalComplete ? "FESTIVAL COMPLETE!" : "MISSION COMPLETE!"}
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#EAD4B0]/90 truncate">
                {level.badge}: {level.name} · Mission {mission.id}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#2F7D4A]/90 border border-[#9DE6B5]/60 text-[11px] font-bold text-[#F4EBDD]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#9DE6B5]" />
              <span>Completed</span>
            </span>
            <span className="text-xs text-[#DFC498] font-mono hidden sm:inline">
              {companionMode === "solo" ? "Solo" : "With Miko"} · {diffLabel}
            </span>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 overflow-y-auto">
          <div className="flex items-start gap-3.5 sm:gap-4">
            <CompletionPortrait
              src={showHeroPortrait ? ASSETS.heroinePortrait : ASSETS.mikoPortrait}
              alt={showHeroPortrait ? "Burka Avenger" : "Miko"}
            />
            <div className="space-y-1.5 min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-[#8A241E]">
                {isFinalComplete
                  ? "Congratulations, Hero of Gulzar Valley!"
                  : `Congratulations! Mission ${mission.id} Complete`}
              </p>
              <h2 className="font-display text-xl sm:text-3xl font-bold text-[#141E30] leading-tight">
                {isFinalComplete ? "Festival of Lights Unlocked!" : mission.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#2A1E17]/85 leading-relaxed">
                {summaryStory[missionId] || "Mission completed!"}
              </p>
            </div>
          </div>

          {mission?.worldChange && (
            <div className="rounded-xl bg-[#EAD4B0]/65 border border-[#A67C4B]/45 px-4 py-3 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#C56B4B] shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#5C3D28]">
                  What Changed in Gulzar Valley
                </p>
                <p className="text-sm font-semibold text-[#141E30] leading-snug">
                  {mission.worldChange}
                </p>
              </div>
            </div>
          )}

          {/* Validated Score Breakdown & 1-3 Star Rating */}
          {scoreResult && (
            <div className="rounded-xl bg-white/85 border border-[#1E3046]/25 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#3E7180]">
                    <Trophy className="w-4 h-4 text-[#E8B45B]" />
                    <span>Mission Score</span>
                  </span>
                  <div
                    className="inline-flex items-center gap-1 bg-[#141E30] px-2.5 py-1 rounded-lg border border-[#E8B45B]/50"
                    aria-label={`${starsEarned} out of 3 stars earned`}
                  >
                    {[1, 2, 3].map((n) => (
                      <Star
                        key={n}
                        className={`w-4 h-4 ${
                          n <= starsEarned
                            ? "text-[#E8B45B] fill-[#E8B45B]"
                            : "text-[#DFC498]/35"
                        }`}
                      />
                    ))}
                    <span className="ml-1 text-[11px] font-bold text-[#F4EBDD] tabular-nums">
                      {starsEarned}/3
                    </span>
                  </div>
                </div>
                <span className="font-mono tabular-nums text-2xl font-bold text-[#141E30]">
                  +{scoreResult.score} pts
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                <span className="px-2 py-0.5 rounded bg-[#5E7347]/15 text-[#2D4B22] border border-[#5E7347]/30">
                  ★ Cleared
                </span>
                <span
                  className={`px-2 py-0.5 rounded border ${
                    starReasons.speedStar
                      ? "bg-[#E8B45B]/25 text-[#5C3D28] border-[#E8B45B]"
                      : "bg-[#141E30]/5 text-[#5C3D28]/60 border-[#141E30]/10"
                  }`}
                >
                  {starReasons.speedStar ? "★ Fast Time" : `☆ Beat ${fmtSec(starReasons.parTimeSec)}`}
                </span>
                <span
                  className={`px-2 py-0.5 rounded border ${
                    starReasons.skillStar
                      ? "bg-[#E8B45B]/25 text-[#5C3D28] border-[#E8B45B]"
                      : "bg-[#141E30]/5 text-[#5C3D28]/60 border-[#141E30]/10"
                  }`}
                >
                  {starReasons.skillStar ? "★ Safe & Thorough" : "☆ High Hearts or 2 Clues"}
                </span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center text-[11px] pt-2 border-t border-[#1E3046]/12">
                <div>
                  <span className="block text-[#5C3D28]">Base</span>
                  <strong className="font-mono">{scoreResult.breakdown?.basePoints}</strong>
                </div>
                <div>
                  <span className="block text-[#5C3D28]">Speed</span>
                  <strong className="font-mono">+{scoreResult.breakdown?.speedBonus}</strong>
                </div>
                <div>
                  <span className="block text-[#5C3D28]">Hearts</span>
                  <strong className="font-mono">+{scoreResult.breakdown?.livesBonus}</strong>
                </div>
                <div>
                  <span className="block text-[#5C3D28]">Clues</span>
                  <strong className="font-mono">+{scoreResult.breakdown?.clueBonus}</strong>
                </div>
                <div>
                  <span className="block text-[#5C3D28]">Lamps</span>
                  <strong className="font-mono">+{scoreResult.breakdown?.lanternBonus}</strong>
                </div>
                <div>
                  <span className="block text-[#5C3D28]">Bonus</span>
                  <strong className="font-mono">x{scoreResult.breakdown?.difficultyMultiplier}</strong>
                </div>
              </div>
            </div>
          )}

          {newlyCompletedChallenges.length > 0 && (
            <div className="rounded-xl bg-[#5E7347]/12 border border-[#5E7347]/40 p-3.5 space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#5E7347]">
                Task Finished!
              </p>
              {newlyCompletedChallenges.map((c) => (
                <div key={c.id} className="flex items-center justify-between text-xs font-semibold text-[#141E30]">
                  <span>{c.title}</span>
                  <span className="font-mono text-[#C56B4B]">
                    +{c.rewardCoins} Coins · +{c.rewardScore} Score
                  </span>
                </div>
              ))}
            </div>
          )}

          {grantedUpgrade && (
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#3E7180]/12 border border-[#3E7180]/40 text-sm text-[#141E30]">
              <Sparkles className="w-5 h-5 text-[#3E7180] shrink-0" />
              <div>
                <p className="font-bold text-[#141E30]">
                  New Upgrade Earned: {grantedUpgrade.name}
                </p>
                <p className="text-xs text-[#2A1E17]/80">{grantedUpgrade.description}</p>
              </div>
            </div>
          )}

          {rescueKeyAwarded > 0 && (
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#E8B45B]/25 border border-[#E8B45B] text-sm text-[#141E30]">
              <KeyRound className="w-5 h-5 text-[#C56B4B] shrink-0" />
              <div>
                <p className="font-bold text-[#141E30]">
                  +{rescueKeyAwarded} Rescue Key Earned! (Total: {rescueKeys})
                </p>
                <p className="text-xs text-[#5C3D28]">
                  Use a Rescue Key inside Help Me [H] anytime to skip one tough obstacle.
                </p>
              </div>
            </div>
          )}

          {/* Stats Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 border-y border-[#1E3046]/15 text-center">
            <div>
              <p className="text-xs font-medium text-[#3E7180]">Lamps</p>
              <p className="font-mono tabular-nums text-lg font-bold text-[#E8B45B] bg-[#141E30] rounded px-2 py-0.5 inline-block mt-1">
                {recoveredLanterns.length}/{LANTERNS.length}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#3E7180]">Rewards &amp; Coins</p>
              <p className="font-mono tabular-nums text-lg font-bold text-[#C56B4B] mt-1 inline-flex items-center gap-1">
                <Coins className="w-4 h-4 text-[#E8B45B]" />
                <span>{coins}</span>
              </p>
              {missionCoinsEarned > 0 && (
                <p className="text-[11px] font-semibold text-[#5E7347]">
                  +{missionCoinsEarned} mission bonus
                </p>
              )}
            </div>
            <div>
              <p className="text-xs font-medium text-[#3E7180]">Time &amp; Clues</p>
              <p className="font-mono tabular-nums text-sm font-bold text-[#141E30] mt-1.5 inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#3E7180]" />
                <span>{fmtSec(elapsedSeconds)} · {collectedClues.length}/{CLUES.length}</span>
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#3E7180]">Hearts Left</p>
              <p className="font-mono tabular-nums text-lg font-bold text-[#C56B4B] mt-1 inline-flex items-center gap-1">
                <Heart className="w-4 h-4 fill-[#C56B4B] text-[#C56B4B]" />
                <span>{livesRemaining}/{resolvedMaxLives}</span>
              </p>
            </div>
          </div>

          {(isFinalComplete || freeRoamFestival) && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-[#EAD4B0]/85 border border-[#A67C4B]/45 text-sm text-[#141E30]">
              <Award className="w-6 h-6 text-[#C56B4B] shrink-0" />
              <span>
                Open Valley Festival is unlocked across all 6 lands! {recoveredLanterns.length}/{LANTERNS.length} lamps, {collectedFragments.length}/18 sparks, and all stats are saved.
              </span>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              {onOpenAtlas && (
                <button
                  type="button"
                  onClick={onOpenAtlas}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#EAD4B0] text-[#141E30] border border-[#1E3046]/25 text-xs font-semibold hover:bg-[#DFC498] cursor-pointer whitespace-nowrap"
                >
                  <Compass className="w-3.5 h-3.5 text-[#C56B4B]" />
                  <span>Valley Atlas</span>
                </button>
              )}
              <button
                type="button"
                onClick={onOpenJournal}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#EAD4B0] text-[#141E30] border border-[#1E3046]/25 text-xs font-semibold hover:bg-[#DFC498] cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#3E7180]" />
                <span>Clue Book</span>
              </button>
              {onOpenLeaderboard && (
                <button
                  type="button"
                  onClick={onOpenLeaderboard}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#EAD4B0] text-[#141E30] border border-[#1E3046]/25 text-xs font-semibold hover:bg-[#DFC498] cursor-pointer whitespace-nowrap"
                >
                  <Trophy className="w-3.5 h-3.5 text-[#C56B4B]" />
                  <span>Top Players</span>
                </button>
              )}
              <button
                type="button"
                onClick={onReturnTitle}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#EAD4B0] text-[#141E30] border border-[#1E3046]/25 text-xs font-semibold hover:bg-[#DFC498] cursor-pointer whitespace-nowrap"
              >
                <Home className="w-3.5 h-3.5 text-[#141E30]" />
                <span>Menu</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
              {onKeepExploring && (
                <button
                  type="button"
                  onClick={onKeepExploring}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#3E7180] text-[#F4EBDD] font-semibold text-xs sm:text-sm hover:bg-[#1E3046] transition-colors cursor-pointer whitespace-nowrap flex-1 sm:flex-initial"
                >
                  <Footprints className="w-3.5 h-3.5 shrink-0" />
                  <span>Continue Exploring</span>
                </button>
              )}

              {isFinalComplete ? (
                <button
                  type="button"
                  onClick={onReplayMission}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#141E30] text-[#FFE59E] border border-[#E8B45B]/55 font-semibold text-sm hover:bg-[#C56B4B] hover:text-[#F4EBDD] transition-colors cursor-pointer whitespace-nowrap shadow-md flex-1 sm:flex-initial"
                >
                  <RotateCcw className="w-4 h-4 shrink-0" />
                  <span>Play Again</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onNextMission}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#141E30] text-[#FFE59E] border border-[#E8B45B]/55 font-semibold text-sm hover:bg-[#C56B4B] hover:text-[#F4EBDD] transition-colors cursor-pointer whitespace-nowrap shadow-md flex-1 sm:flex-initial"
                >
                  <span>Next Mission (M{missionId + 1})</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
