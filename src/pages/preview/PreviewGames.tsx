import { useState } from "react";
import ChoiceGame from "@/feature/adventure/ui/choice-game";
import SentenceGame from "@/feature/adventure/ui/sentence-game";
import Lobby from "@/pages/lobbby/ui/lobby";
import { Button } from "@/shared/ui/button";

const mockQuiz = {
  id: "1",
  stepNumber: 1,
  type: "quiz" as const,
  wordQuestion: "table",
  options: [
    { id: 1, text: "стол" },
    { id: 2, text: "стул" },
    { id: 3, text: "дверь" },
    { id: 4, text: "окно" },
  ],
};

const mockSentence = {
  id: "2",
  stepNumber: 2,
  type: "sentence" as const,
  words: [
    { id: "1", word: "Мен" },
    { id: "2", word: "кафеда" },
    { id: "3", word: "чәй" },
    { id: "4", word: "эчәм" },
  ],
};

export default function PreviewGames() {
  const [screen, setScreen] = useState<"quiz" | "sentence" | "lobby" | "finish">("quiz");

  return (
    <div className="w-full h-full flex flex-col">
      {/* switcher */}
      <div className="flex gap-2 p-3 border-b border-lightPrimary/30 shrink-0">
        {(["quiz", "sentence", "lobby", "finish"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setScreen(s)}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${screen === s ? "bg-primary text-white" : "bg-lightPrimary/40 text-gray"}`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-hidden">
        {screen === "quiz" && (
          <ChoiceGame gameData={mockQuiz} answerHandler={() => {}} />
        )}
        {screen === "sentence" && (
          <SentenceGame gameData={mockSentence} answerHandler={() => {}} />
        )}
        {screen === "lobby" && <Lobby />}
        {screen === "finish" && (
          <div className="w-full h-full flex items-center justify-center p-6">
            <div className="w-full max-w-[520px] bg-background rounded-[28px] p-6 flex flex-col gap-4 border border-lightPrimary/30 shadow-lg">
              <div className="text-2xl font-bold text-gray">Игра завершена</div>
              <div className="text-sm text-gray/60">Ваше место: 2 из 5</div>
              <div className="text-5xl font-bold text-pulpe">840 очков</div>
              <Button className="w-full">Выйти в главное меню</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
