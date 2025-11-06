import { useState, useEffect } from "react";
import { useCharacterState } from "./hooks/useCharacterState";
import { useAttackRolls } from "./hooks/useAttackRolls";
import {
  AC_VALUES,
  rangerActive,
  wolfActive,
  wolfInactive,
  logoAnimation,
  logoFallback,
  MAIN_CHARACTER_NAME,
  SECONDARY_CHARACTER_NAME,
} from "./constants";
import { CharacterCard } from "./components/CharacterCard";
import { AttackResultCard } from "./components/AttackResultCard";
import { Modal } from "./components/Modal";
import { MainCharacterSection } from "./components/MainCharacterSection";

export default function App() {
  const [isIOS, setIsIOS] = useState<boolean>(false);
  const [hasSecondary] = useState<boolean>(true);

  const {
    creatureAC,
    setCreatureAC,
    firstRound,
    setFirstRound,
    dreadfulStrike,
    setDreadfulStrike,
    huntersMark,
    setHuntersMark,
    zephyrStrike,
    setZephyrStrike,
    weapon,
    handleWeaponChange,
    secondaryActive,
    setSecondaryActive,
    includeSecondaryInRoll,
    setIncludeSecondaryInRoll,
    tooltip,
    setTooltip,
    errorPopup,
    setErrorPopup,
    logoKey,
    triggerLogoAnimation,
  } = useCharacterState();

  const {
    attackResultsMain,
    attackResultsSecondary,
    rollAll,
    getAttackIcon,
    totalMain,
    totalCombined,
  } = useAttackRolls({
    weapon,
    firstRound,
    huntersMark,
    zephyrStrike,
    dreadfulStrike,
    creatureAC,
    secondaryActive,
    includeSecondaryInRoll,
    hasSecondary,
  });

  useEffect(() => {
    const ua = navigator.userAgent || navigator.vendor || (window as any).opera; // eslint-disable-line
    if (
      /iPad|iPhone|iPod/.test(ua) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
    )
      setIsIOS(true);
  }, []);

  const handleRollAll = () => {
    rollAll();
    triggerLogoAnimation();
  };

  /* ---------------- Render ---------------- */
  return (
    <div className="min-h-screen p-6 md:p-10 font-['Roboto'] text-white bg-neutral-900 relative">
      <h1 className="text-4xl font-bold mb-4 text-center">Roll of Fate</h1>

      {/* LOGO */}
      <div className="flex justify-center mb-6">
        <div className="w-[300px] h-[300px] flex items-center justify-center">
          {isIOS ? (
            <img
              src={logoFallback}
              alt="logo"
              width="300"
              height="300"
              className="rounded-md object-contain"
            />
          ) : (
            <video
              key={logoKey}
              src={logoAnimation}
              width="300"
              height="300"
              autoPlay
              muted
              playsInline
              onEnded={(e) => (e.target as HTMLVideoElement).pause()}
              className="rounded-md object-contain"
            />
          )}
        </div>
      </div>

      {/* AC BUTTONS */}
      <p className="font-semibold mb-1">Creature AC</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {AC_VALUES.map((ac) => (
          <button
            key={ac}
            onClick={() => setCreatureAC(ac)}
            className={`px-3 py-1 rounded border ${
              creatureAC === ac
                ? "bg-amber-500 text-black"
                : "bg-neutral-800 hover:bg-neutral-700 border-neutral-700"
            }`}
          >
            {ac}
          </button>
        ))}
      </div>

      {/* MAIN CHARACTER */}
      <MainCharacterSection
        mainName={MAIN_CHARACTER_NAME}
        mainPhoto={rangerActive}
        firstRound={firstRound}
        setFirstRound={setFirstRound}
        dreadfulStrike={dreadfulStrike}
        setDreadfulStrike={setDreadfulStrike}
        huntersMark={huntersMark}
        setHuntersMark={setHuntersMark}
        zephyrStrike={zephyrStrike}
        setZephyrStrike={setZephyrStrike}
        handleWeaponChange={handleWeaponChange}
        weapon={weapon}
        rollAll={handleRollAll}
        includeSecondaryInRoll={includeSecondaryInRoll}
        setIncludeSecondaryInRoll={setIncludeSecondaryInRoll}
        setTooltip={setTooltip}
      />

      {/* MAIN CHARACTER ATTACK RESULTS */}
      {attackResultsMain.map((r, i) => (
        <AttackResultCard key={i} {...r} icon={getAttackIcon(r.label)} />
      ))}

      {!!attackResultsMain.length && (
        <div className="mt-8 text-center text-2xl font-bold">
          Total Damage (SUCCESS only): {totalMain}
        </div>
      )}

      {/* SECONDARY CHARACTER */}
      {hasSecondary && (
        <div className="border-t border-neutral-700 pt-6 mt-6">
          <CharacterCard
            name={SECONDARY_CHARACTER_NAME}
            photo={secondaryActive ? wolfActive : wolfInactive}
            onClick={() => setSecondaryActive(!secondaryActive)}
            muted={!secondaryActive}
            note={
              secondaryActive
                ? "Active (click to disable)"
                : "Inactive (click to enable)"
            }
          />
        </div>
      )}

      {/* SECONDARY CHARACTER ATTACK RESULTS */}
      {attackResultsSecondary.map((r, i) => (
        <AttackResultCard key={i} {...r} icon={getAttackIcon(r.label)} />
      ))}

      {/* COMBINED TOTAL */}
      {(attackResultsMain.length > 0 || attackResultsSecondary.length > 0) && (
        <div className="mt-10 text-center text-3xl font-extrabold text-amber-400">
          Combined Total Damage (SUCCESS only): {totalCombined}
        </div>
      )}

      {/* MODALS */}
      {tooltip && (
        <Modal
          title={tooltip.title}
          content={tooltip.content}
          onClose={() => setTooltip(null)}
        />
      )}
      {errorPopup && (
        <Modal
          title="⚠ Error"
          content={errorPopup}
          onClose={() => setErrorPopup(null)}
        />
      )}
    </div>
  );
}
