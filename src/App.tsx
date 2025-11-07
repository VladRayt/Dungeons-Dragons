import { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Settings } from "lucide-react";
import {
  validateAndReadImageFile,
  IMAGE_VALIDATION,
} from "./utils/fileValidation";
import { showError } from "./utils/notifications";
import { useCharacterState } from "./hooks/useCharacterState";
import { useAttackRolls } from "./hooks/useAttackRolls";
import { useLoadUserData } from "./hooks/useLocalStorage";
import { useIsIOS } from "./hooks/useDeviceDetection";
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
import { Header } from "./components/Header";
import { ACButtons } from "./components/ACButtons";
import backgroundImage from "./assets/background.jpg";

export default function App() {
  const isIOS = useIsIOS();

  // Load user data from localStorage
  const {
    userName,
    setUserName,
    userAvatar,
    setUserAvatar,
    customBackground,
    setCustomBackground,
  } = useLoadUserData();

  // Settings state
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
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
  });

  const handleRollAll = () => {
    rollAll();
    triggerLogoAnimation();
  };

  const handleReset = () => {
    setCreatureAC(15);
    setFirstRound(true);
    setDreadfulStrike(false);
    setHuntersMark(false);
    setZephyrStrike(false);
    handleWeaponChange("longbow");
    setSecondaryActive(true);
    clearResults();
    triggerLogoAnimation();
  };

  const handleUploadBackground = async (file: File) => {
    const result = await validateAndReadImageFile(
      file,
      IMAGE_VALIDATION.BACKGROUND
    );

    if (!result.success || !result.data) {
      showError(result.error || "Failed to upload image");
      return;
    }

    setCustomBackground(result.data);
    try {
      localStorage.setItem("customBackground", result.data);
    } catch (error) {
      console.error("Failed to save background to localStorage:", error);
      showError("Failed to save background. The image might be too large.");
    }
  };

  const handleOpenAllCharacters = () => {
    if (showAllCharactersPanel) {
      setIsAllCharactersPanelOpen(true);
      setIsSettingsOpen(false);
    }
  };

  const characters = [
    {
      id: "main",
      name: MAIN_CHARACTER_NAME,
      photo: rangerActive,
      isActive: true,
    },
    {
      id: "fang",
      name: SECONDARY_CHARACTER_NAME,
      photo: wolfActive,
      isActive: secondaryActive,
    },
  ];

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
      <Header
        totalCombined={totalCombined}
        onReset={handleReset}
        isIOS={isIOS}
        logoKey={logoKey}
        logoAnimation={logoAnimation}
        logoFallback={logoFallback}
      />

      {/* AC BUTTONS */}
      <ACButtons
        creatureAC={creatureAC}
        setCreatureAC={setCreatureAC}
        acValues={AC_VALUES}
      />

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

        {/* KODA ATTACK RESULTS */}
        {attackResultsSecondary.length > 0 && (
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
            setIsAllCharactersPanelOpen(false);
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
