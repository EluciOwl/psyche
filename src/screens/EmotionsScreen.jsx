import { useState, useEffect } from "react";
import "./EmotionsScreen.css";
import HomeButton from "../components/HomeButton.jsx";
import { Card } from "../components/Card.jsx";
import { positionObject } from "../utils/positionObject.js";
import { useTypewriter } from "../hooks/useTypewriter.js";
import { SparkleEffect } from "../components/SparkleEffect.jsx";
import { load, save, KEYS } from "../utils/storage.js";
import { remove } from "../utils/removeById.js";
import { useDrag } from "../hooks/useDrag.js";

const PARTICLE_COLOR = "rgba(255, 255, 255, 0.35)";

const INPUT_EMOJIS = [
  "(≧◡≦)",
  "(*＾▽＾)／",
  "(≧ω≦)",
  "(=^･ω･^=)",
  "(* ´ ▽ ` *)",
];

const MAX_EMOTIONS = 18;
const DEFAULT_EMOTIONS = [
  "Happy",
  "Lonely",
  "Calm",
  "Ashamed",
  "Proud",
  "Anxious",
  "Hopeful",
  "Angry",
  "Loved",
  "Sad",
  "Excited",
  "Guilty",
].map((text) => ({
  id: crypto.randomUUID(),
  text,
}));

/* --- for additional classifications later ---
const EMOTIONS_PLEASANT = [
  "Happy",
  "Calm",
  "Proud",
  "Hopeful",
  "Love",
  "Excited",
];
const EMOTIONS_UNPLEASANT = [
  "Lonely",
  "Ashamed",
  "Anxious",
  "Angry",
  "Sad",
  "Guilty",
];
*/

const EMOTION_TOP_SPACING = 5;
const EMOTION_GAP = 35;

const PER_ROW = 5;
const COLUMN_WIDTH = 22.5;

function EmotionsScreen({ onNavigate, thoughts, setThoughts, onRemove }) {
  const [emotions, setEmotions] = useState(() =>
    load(KEYS.emotions, DEFAULT_EMOTIONS),
  );
  const [isCardInZone, setIsCardInZone] = useState(false);

  useEffect(() => {
    save(KEYS.emotions, emotions);
  }, [emotions]);

  const typedEmojis = useTypewriter(INPUT_EMOJIS, 200);

  const [input, setInput] = useState("");
  const cleanValue = input.trim();

  const alreadyThere = emotions.some(
    (emotion) => emotion.text.toLowerCase() === cleanValue.toLowerCase(),
  );

  function addEmotion() {
    if (cleanValue === "" || alreadyThere || emotions.length >= MAX_EMOTIONS)
      return;
    const newEmotion = { id: crypto.randomUUID(), text: cleanValue };
    setEmotions((prev) => [...prev, newEmotion]);

    setInput("");
  }

  const { activeElementId, pressElement, dragPosition, moveElement } =
    useDrag();

  return (
    <div
      className="emotions-screen"
      onPointerMove={(event) => moveElement(event)}
    >
      <HomeButton onClick={() => onNavigate("home")} />
      <div className="workbench">
        <div className="input-panel">
          <div className="input-group">
            <input
              name="emotions"
              type="text"
              className="emotions-input"
              maxLength="15"
              autoComplete="off"
              placeholder={typedEmojis}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addEmotion()}
            />
            <SparkleEffect color={PARTICLE_COLOR}>
              <button className="add-button" onClick={addEmotion}>
                +
              </button>
            </SparkleEffect>
          </div>
          <div className="emotion-list">
            {emotions.map((emotion, emotionCounter) => {
              const row = emotionCounter % PER_ROW;
              const spotInRow = Math.floor(emotionCounter / PER_ROW);
              const EMOTION_LEFT_SPACING = row * COLUMN_WIDTH;
              const position = positionObject(
                spotInRow,
                EMOTION_TOP_SPACING,
                EMOTION_LEFT_SPACING,
                EMOTION_GAP,
              );
              return (
                <div
                  key={emotion.id}
                  className={
                    activeElementId === emotion.id
                      ? "emotion-box pulse grabbing"
                      : "emotion-box pulse"
                  }
                  onPointerDown={(event) => pressElement(event, emotion.id)}
                  style={
                    activeElementId === emotion.id
                      ? { left: dragPosition.x, top: dragPosition.y }
                      : position
                  }
                >
                  <span className="emotion-text">{emotion.text}</span>
                  <button
                    className="emotion-remove"
                    onClick={() => remove(emotion.id, setEmotions)}
                  >
                    X
                  </button>
                </div>
              );
            })}
          </div>
        </div>
        <div className="drop-zone">
          <span className="drop-text">drop card here</span>
        </div>
        <button className="confirm-button">Release</button>
      </div>
      <ul className="card-field">
        {thoughts.map((thought) => {
          return (
            <Card
              key={thought.id}
              text={thought.text}
              onRemove={() => onRemove(thought.id, setThoughts)}
              onPress={(event) => pressElement(event, thought.id)}
              isGrabbed={activeElementId === thought.id}
              position={
                activeElementId === thought.id
                  ? { left: dragPosition.x, top: dragPosition.y }
                  : undefined
              }
            />
          );
        })}
      </ul>
    </div>
  );
}
export default EmotionsScreen;
