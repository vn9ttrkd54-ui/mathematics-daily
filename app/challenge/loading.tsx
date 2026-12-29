import styles from "@/components/challenge/challenge.module.css";

// Keep the navigation preview independent of today's question and the viewer.
export default function ChallengeLoading() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Daily competition</p>
            <h1 className={styles.title}>Daily Challenge</h1>
          </div>
        </header>
        <div className={styles.recordPlaceholder} role="status">Loading challenge…</div>
      </div>
    </div>
  );
}
