import { useEffect, useRef, useState } from "react";
import { CheckCircle2, RotateCw, Sparkles, X } from "lucide-react";

const TILES = [
  {
    id: "lotus",
    label: "Lotus Tile",
    hint: "Point the gold tip UP",
    startRot: 90,
    colors: { bg: "#1E3046", accent: "#E8B45B", trim: "#D94E5A" },
  },
  {
    id: "peacock",
    label: "Peacock Feather",
    hint: "Point the feather crest UP",
    startRot: 180,
    colors: { bg: "#205B52", accent: "#7BD88F", trim: "#FFE59E" },
  },
  {
    id: "star",
    label: "Chinar Star Crest",
    hint: "Point the crown star UP",
    startRot: 270,
    colors: { bg: "#7D2E3A", accent: "#F2A83B", trim: "#A8E0F4" },
  },
  {
    id: "vine",
    label: "Village Flower Arch",
    hint: "Point the top flower UP",
    startRot: 90,
    colors: { bg: "#3A4E7A", accent: "#FFE59E", trim: "#3FA6B8" },
  },
];

function TileArt({ tile, rotation, aligned }) {
  return (
    <div
      className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl border-2 flex items-center justify-center transition-transform duration-200 shadow-inner"
      style={{
        backgroundColor: tile.colors.bg,
        borderColor: aligned ? "#FFE59E" : "rgba(232,180,91,0.45)",
        transform: `rotate(${rotation}deg)`,
      }}
    >
      {/* Top alignment crown marker */}
      <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20">
        {/* Decorative outer ring */}
        <circle cx="40" cy="40" r="32" fill="none" stroke={tile.colors.accent} strokeWidth="2.5" strokeDasharray="6 4" />
        {/* Directional apex crown (must point UP = 0 deg) */}
        <polygon points="40,6 49,23 31,23" fill={tile.colors.accent} stroke="#141E30" strokeWidth="1.5" />
        {/* Central truck-art motif */}
        <circle cx="40" cy="44" r="14" fill={tile.colors.trim} stroke="#141E30" strokeWidth="1.8" />
        <circle cx="40" cy="44" r="6" fill="#FFE59E" />
        <path d="M22 58 Q40 48 58 58" fill="none" stroke={tile.colors.accent} strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export default function TruckArtPuzzleModal({ title = "Fix the Truck-Art Arch", subtitle, onComplete, onClose }) {
  const [rotations, setRotations] = useState(() => TILES.map((t) => t.startRot));
  const [completed, setCompleted] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const alignedFlags = rotations.map((r) => r % 360 === 0);
  const alignedCount = alignedFlags.filter(Boolean).length;
  const allAligned = alignedCount === TILES.length;

  useEffect(() => {
    if (!allAligned) return undefined;
    setCompleted(true);
    const timer = setTimeout(() => {
      onCompleteRef.current?.();
    }, 650);
    return () => clearTimeout(timer);
  }, [allAligned]);

  const rotateTile = (idx) => {
    if (completed) return;
    setRotations((prev) => prev.map((r, i) => (i === idx ? (r + 90) % 360 : r)));
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose?.();
      } else if (["1", "2", "3", "4"].includes(e.key)) {
        rotateTile(Number(e.key) - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [completed]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#141E30]/82 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      data-testid="truck-art-puzzle-modal"
    >
      <div className="w-full max-w-lg rounded-2xl bg-[#F4EBDD] text-[#141E30] border-2 border-[#E8B45B] shadow-2xl overflow-hidden animate-jurni-enter">
        <div className="bg-[#141E30] text-[#F4EBDD] px-4 sm:px-5 py-3.5 border-b border-[#E8B45B]/45 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles className="w-5 h-5 text-[#E8B45B] shrink-0" />
            <div className="min-w-0">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#FFE59E] truncate">{title}</h2>
              <p className="text-[11px] text-[#DFC498] truncate">
                {subtitle || "Tap each painted tile until its gold tip points straight UP"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg bg-[#1E3046] text-[#F4EBDD] hover:bg-[#C56B4B] flex items-center justify-center cursor-pointer shrink-0"
            aria-label="Close puzzle"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          {/* Alignment Guide Banner */}
          <div className="flex items-center justify-between gap-2 rounded-xl bg-[#EAD4B0]/70 border border-[#A67C4B]/40 px-3.5 py-2 text-xs">
            <span className="font-semibold text-[#5C3D28]">
              Guide: Turn every tile so the gold triangle points <strong>UP</strong>
            </span>
            <span className="font-mono font-bold text-[#141E30] bg-[#FFE59E]/80 px-2 py-0.5 rounded">
              {alignedCount}/{TILES.length}
            </span>
          </div>

          {/* 4 Interactive Painted Truck-Art Tiles */}
          <div className="grid grid-cols-2 gap-3">
            {TILES.map((tile, idx) => {
              const isAligned = alignedFlags[idx];
              return (
                <button
                  key={tile.id}
                  type="button"
                  data-testid={`puzzle-tile-${tile.id}`}
                  onClick={() => rotateTile(idx)}
                  className={`min-h-[124px] rounded-xl border-2 p-3 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer select-none ${
                    isAligned
                      ? "bg-[#2F7D4A]/12 border-[#2F7D4A] ring-2 ring-[#2F7D4A]/30"
                      : "bg-white/85 border-[#A67C4B]/45 hover:border-[#C56B4B] active:scale-[0.98]"
                  }`}
                >
                  <TileArt tile={tile} rotation={rotations[idx]} aligned={isAligned} />
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#141E30]">
                    {isAligned ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2F7D4A]" />
                        <span className="text-[#2F7D4A]">{tile.label}</span>
                      </>
                    ) : (
                      <>
                        <RotateCw className="w-3.5 h-3.5 text-[#C56B4B]" />
                        <span>{tile.label}</span>
                      </>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            <span className="text-xs text-[#5C3D28]">
              {allAligned ? "Arch fixed! Village lights are shining!" : "Click/tap a tile (or press 1–4) to turn it"}
            </span>
            {allAligned ? (
              <button
                type="button"
                onClick={onComplete}
                className="px-4 py-2 rounded-lg bg-[#2F7D4A] text-[#F4EBDD] text-xs font-bold shadow cursor-pointer"
              >
                Finish Arch
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-2 rounded-lg border border-[#1E3046]/25 text-xs font-semibold text-[#141E30] hover:bg-[#EAD4B0] cursor-pointer"
              >
                Back to Village
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
