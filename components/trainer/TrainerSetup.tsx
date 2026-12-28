import Image from "next/image";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import logo from "@/app/apple-icon.png";
import type { Division } from "@/types/question";
import TrainerDivisionAnimation from "./TrainerDivisionAnimation";
import styles from "./trainer-setup.module.css";

type TrainerSetupProps = {
  division: Division;
  startingDifficulty: number | null;
  prioritizeBookmarks: boolean;
  onPrioritizeBookmarksChange: (enabled: boolean) => void;
  error: string | null;
  loading: boolean;
  onDivisionChange: (division: Division) => void;
  onStartingDifficultyChange: (difficulty: number | null) => void;
  onStart: () => void;
};

const divisions = [{ name: "Mu", symbol: "Μ" }, { name: "Alpha", symbol: "Α" }, { name: "Theta", symbol: "Θ" }] as const;

export default function TrainerSetup({ division, startingDifficulty, prioritizeBookmarks, onPrioritizeBookmarksChange, error, loading, onDivisionChange, onStartingDifficultyChange, onStart }: TrainerSetupProps) {
  return (
    <main className={`${styles.page} ${styles[division.toLowerCase()]}`}>
      <div className={styles.inner}>
        <header className={styles.heading}>
          <Image src={logo} alt="" width={170} height={170} unoptimized className={styles.watermark} />
          <p>Adaptive practice</p>
          <h1>Daily Trainer</h1>
          <span className={styles.rule} aria-hidden="true" />
        </header>
        <TrainerDivisionAnimation division={division} />
        <form className={styles.form} onSubmit={event => { event.preventDefault(); if (!loading) onStart(); }}>
          <fieldset disabled={loading} className={styles.divisions}>
            <legend className={styles.hidden}>Division</legend>
            {divisions.map(item => (
              <label key={item.name} className={`${styles.choice} ${styles[item.name.toLowerCase()]} ${division === item.name ? styles.selected : ""}`}>
                <input type="radio" name="trainer-division" value={item.name} checked={division === item.name} onChange={() => onDivisionChange(item.name)} />
                <span className={styles.symbol} aria-hidden="true">{item.symbol}</span>
                <span>{item.name.toUpperCase()}</span>
                {division === item.name && <Check size={18} className={styles.check} aria-hidden="true" />}
              </label>
            ))}
          </fieldset>
          <div className={styles.difficulty}>
            <label htmlFor="trainer-starting-difficulty">Starting difficulty</label>
            <div className={styles.selectWrap}>
              <select
                id="trainer-starting-difficulty"
                value={startingDifficulty ?? "auto"}
                disabled={loading}
                onChange={event => onStartingDifficultyChange(event.target.value === "auto" ? null : Number(event.target.value))}
              >
                <option value="auto">Auto</option>
                {[1, 2, 3, 4, 5].map(difficulty => <option key={difficulty} value={difficulty}>{difficulty} / 5</option>)}
              </select>
              <ChevronDown size={18} aria-hidden="true" />
            </div>
          </div>
          <label className={styles.bookmarkOption}>
            <span>
              <strong>Prioritize bookmarks</strong>
              <span id="trainer-bookmark-hint">Mix in about one saved question every three questions.</span>
            </span>
            <input
              type="checkbox"
              role="switch"
              aria-label="Prioritize bookmarks"
              aria-describedby="trainer-bookmark-hint"
              checked={prioritizeBookmarks}
              disabled={loading}
              onChange={event => onPrioritizeBookmarksChange(event.target.checked)}
            />
          </label>
          {error && <p role="alert" className={styles.error}>{error}</p>}
          <button type="submit" disabled={loading} aria-busy={loading} className={styles.start}>
            {loading ? "Loading Trainer..." : "Start Trainer"}<ArrowRight size={19} aria-hidden="true" />
          </button>
        </form>
      </div>
    </main>
  );
}
