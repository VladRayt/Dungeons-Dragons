import { useState, useEffect } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { RotateCcw, Settings } from "lucide-react";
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
import { MainCharacterSection } from "./components/MainCharacterSection";
import { SecondaryCharacterCard } from "./components/SecondaryCharacterCard";
import { SettingsModal } from "./components/SettingsModal";
import { AllCharactersPanel } from "./components/AllCharactersPanel";
import { AttackResultCard } from "./components/AttackResultCard";
import backgroundImage from "./assets/background.jpg";

export default function App() {
  const [isIOS, setIsIOS] = useState<boolean>(false);
  const [hasSecondary] = useState<boolean>(true);

  // Settings state
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [userName, setUserName] = useState<string>("");
  const [userAvatar, setUserAvatar] = useState<string>("");
  const [customBackground, setCustomBackground] = useState<string>("");
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);

  // All Characters Panel state
  const [showAllCharactersPanel, setShowAllCharactersPanel] =
    useState<boolean>(true);
  const [isAllCharactersPanelOpen, setIsAllCharactersPanelOpen] =
    useState<boolean>(false);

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
    logoKey,
    triggerLogoAnimation,
  } = useCharacterState();

  const {
    attackResultsMain,
    attackResultsSecondary,
    rollAll,
    clearResults,
    getAttackIcon,
    totalMain,
    totalSec,
    totalCombined,
  } = useAttackRolls({
    weapon,
    firstRound,
    huntersMark,
    zephyrStrike,
    dreadfulStrike,
    creatureAC,
    secondaryActive,
    includeSecondaryInRoll: true,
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

  const handleReset = () => {
    // Reset to initial state without page reload
    setCreatureAC(15);
    setFirstRound(true);
    setDreadfulStrike(false);
    setHuntersMark(false);
    setZephyrStrike(false);
    handleWeaponChange("longbow");
    setSecondaryActive(true);
    clearResults(); // Clear all attack results and reset total damage to 0
    triggerLogoAnimation();
  };

  const handleUploadBackground = (file: File) => {
    // Validate file type
    const validTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
      "image/gif",
    ];
    if (!validTypes.includes(file.type)) {
      alert("Please upload a valid image file (JPEG, PNG, WebP, or GIF)");
      return;
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB in bytes
    if (file.size > maxSize) {
      alert("File size must be less than 5MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setCustomBackground(result);
      try {
        localStorage.setItem("customBackground", result);
      } catch (error) {
        console.error("Failed to save background to localStorage:", error);
        alert("Failed to save background. The image might be too large.");
      }
    };
    reader.onerror = () => {
      alert("Failed to read the image file. Please try another file.");
    };
    reader.readAsDataURL(file);
  };

  const handleOpenAllCharacters = () => {
    if (showAllCharactersPanel) {
      setIsAllCharactersPanelOpen(true);
      setIsSettingsOpen(false); // Close settings when opening all characters
    }
  };

  // Load user data and custom background from localStorage
  useEffect(() => {
    const savedBackground = localStorage.getItem("customBackground");
    if (savedBackground) {
      setCustomBackground(savedBackground);
    }

    const savedUserName = localStorage.getItem("userName");
    if (savedUserName) {
      setUserName(savedUserName);
    }

    const savedUserAvatar = localStorage.getItem("userAvatar");
    if (savedUserAvatar) {
      setUserAvatar(savedUserAvatar);
    }
  }, []);

  // Characters list for AllCharactersPanel
  const characters = [
    {
      id: "main",
      name: MAIN_CHARACTER_NAME,
      photo: rangerActive,
      isActive: true, // Main character is always active
    },
    {
      id: "fang",
      name: SECONDARY_CHARACTER_NAME,
      photo: wolfActive,
      isActive: secondaryActive,
    },
  ];

  /* ---------------- Render ---------------- */
  const bgImage = customBackground || backgroundImage;

  return (
    <div
      className="min-h-screen p-4 md:p-6 font-['Roboto'] text-white relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      {/* HEADER */}
      <div className="flex items-center justify-end relative">
        {/* LOGO - positioned absolutely in top-left corner */}
        <div className="absolute -left-10 -top-5 sm:-top-10 sm:-left-30 md:-left-20 w-[150px] sm:w-[360px] md:w-[252px] lg:w-[360px] pointer-events-auto z-10">
          {isIOS ? (
            <img
              src={logoFallback}
              alt="logo"
              width="360"
              height="360"
              className="rounded-md object-contain"
            />
          ) : (
            <video
              key={logoKey}
              src={logoAnimation}
              width="360"
              height="360"
              autoPlay
              muted
              playsInline
              onEnded={(e) => (e.target as HTMLVideoElement).pause()}
              className="rounded-md object-contain"
            />
          )}
        </div>

        <div className="flex items-center gap-2 mb-6">
          <div className="bg-green-700/80 px-4 py-2 rounded-lg text-[12px] sm:text-base font-semibold">
            Combined Total Damage (SUCCESS only): {totalCombined}
          </div>
          <button
            onClick={handleReset}
            className="bg-green-700/80 hover:bg-green-600/80 p-2 rounded-lg transition-colors"
            title="Reset to default settings"
          >
            <RotateCcw className="h-4.5 w-4.5 sm:h-6 sm:w-6" />
          </button>
        </div>
      </div>

      {/* AC BUTTONS */}
      <div className="text-center mb-4">
        <p className="font-semibold mb-2 text-lg">Creature AC</p>
        <div className="flex flex-wrap justify-center gap-2">
          {AC_VALUES.map((ac) => (
            <button
              key={ac}
              onClick={() => setCreatureAC(ac)}
              className={`w-10 h-10 rounded-full font-semibold transition-all text-sm ${
                creatureAC === ac
                  ? "bg-green-500 text-white scale-110 shadow-lg"
                  : "bg-green-900/50 hover:bg-green-700/70 text-green-300 border border-green-700"
              }`}
            >
              {ac}
            </button>
          ))}
        </div>
      </div>

      {/* CENTRALIZED ROLL BUTTON */}
      <div className="flex justify-center mb-6">
        <button
          onClick={handleRollAll}
          className="bg-green-600 hover:bg-green-500 text-white px-10 py-2 rounded-full text-lg font-bold shadow-xl transition-all hover:scale-105"
        >
          Roll
        </button>
      </div>

      {/* MAIN CONTENT - RESPONSIVE LAYOUT */}
      <div className="space-y-4 xl:grid xl:grid-cols-[400px_1fr] xl:gap-4 xl:space-y-0 mx-auto">
        {/* RANGER CARD */}
        <div className="xl:row-start-1 xl:col-start-1">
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
            totalDamage={attackResultsMain.length > 0 ? totalMain : undefined}
          />
        </div>

        {/* RANGER ATTACK RESULTS */}
        <div className="xl:row-start-1 xl:col-start-2">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 content-start">
            {attackResultsMain.map((r, i) => (
              <AttackResultCard
                key={`main-${i}`}
                {...r}
                icon={getAttackIcon(r.label)}
              />
            ))}
          </div>
        </div>

        {/* KODA CARD */}
        {hasSecondary && (
          <div className="xl:row-start-2 xl:col-start-1">
            <SecondaryCharacterCard
              name={SECONDARY_CHARACTER_NAME}
              photo={wolfActive}
              photoInactive={wolfInactive}
              isActive={secondaryActive}
              onClick={() => setSecondaryActive(!secondaryActive)}
              totalDamage={
                attackResultsSecondary.length > 0 ? totalSec : undefined
              }
            />
          </div>
        )}

        {/* KODA ATTACK RESULTS */}
        {hasSecondary && attackResultsSecondary.length > 0 && (
          <div className="xl:row-start-2 xl:col-start-2">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 content-start">
              {attackResultsSecondary.map((r, i) => (
                <AttackResultCard
                  key={`secondary-${i}`}
                  {...r}
                  icon={getAttackIcon(r.label)}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* TOAST NOTIFICATIONS */}
      <ToastContainer />

      {/* SETTINGS BUTTON - Fixed bottom right */}
      <button
        onClick={() => {
          setIsSettingsOpen(!isSettingsOpen);
          if (!isSettingsOpen) {
            setIsAllCharactersPanelOpen(false); // Close all characters when opening settings
          }
        }}
        className={`fixed bottom-8 right-8 p-4 rounded-full shadow-2xl transition-all hover:scale-110 z-40 ${
          isSettingsOpen
            ? "bg-green-600 text-white"
            : "bg-green-700 hover:bg-green-600 text-white"
        }`}
        title="Settings"
      >
        <Settings className="h-7 w-7" />
      </button>

      {/* SETTINGS PANEL - Floating, non-blocking */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        userName={userName}
        setUserName={setUserName}
        userAvatar={userAvatar}
        setUserAvatar={setUserAvatar}
        onUploadBackground={handleUploadBackground}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        showAllCharactersPanel={showAllCharactersPanel}
        setShowAllCharactersPanel={setShowAllCharactersPanel}
        onOpenAllCharacters={handleOpenAllCharacters}
      />

      {/* ALL CHARACTERS PANEL - Floating, non-blocking */}
      {showAllCharactersPanel && (
        <AllCharactersPanel
          characters={characters}
          onToggleCharacter={(id) => {
            if (id === "fang") {
              setSecondaryActive(!secondaryActive);
            }
          }}
          isOpen={isAllCharactersPanelOpen}
          onClose={() => setIsAllCharactersPanelOpen(false)}
        />
      )}
    </div>
  );
}
