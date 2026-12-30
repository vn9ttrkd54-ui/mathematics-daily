import type { Metadata } from "next";
import Image from "next/image";

import { LegalPage } from "@/components/legal/LegalPage";

import styles from "./credits.module.css";

export const metadata: Metadata = {
  title: "Credits | Mathematics Daily",
  description: "Development, endorsements, and educational material credits for Mathematics Daily.",
};

export default function CreditsPage() {
  return (
    <LegalPage
      title="Credits"
      summary="The people, organizations, and educational material behind Mathematics Daily."
    >
      <div className={styles.credits}>
        <section className={styles.developer} aria-labelledby="credits-developer">
          <Image
            src="/orlando-science-mu-alpha-theta-transparent.png"
            alt="Orlando Science Mu Alpha Theta logo"
            width={1303}
            height={1207}
            sizes="(max-width: 639px) 96px, 152px"
            className={styles.logo}
          />
          <div>
            <h2 id="credits-developer" className={styles.developerLabel}>
              Developed by
            </h2>
            <p className={styles.developerName}>Orlando Science Mu Alpha Theta</p>
          </div>
        </section>

        <section className={styles.row} aria-labelledby="credits-contributors">
          <h2 id="credits-contributors" className={styles.rowTitle}>Co-developers</h2>
          <div className={styles.body}>
            <p>
              <strong>Participating Mu Alpha Theta National Student Delegates</strong>,
              for their contributions to the question bank.
            </p>
          </div>
        </section>

        <section className={styles.row} aria-labelledby="credits-endorsements">
          <h2 id="credits-endorsements" className={styles.rowTitle}>Endorsements</h2>
          <div className={styles.body}>
            <p className={styles.intro}>Officially endorsed by</p>
            <ul className={styles.endorsers}>
              <li>Mu Alpha Theta National Student Delegates</li>
              <li>Florida Association of Mu Alpha Theta Student Delegates</li>
            </ul>
            <p className={styles.note}>
              These endorsements are from the student delegate groups and do not
              represent an endorsement by Mu Alpha Theta as an organization.
            </p>
          </div>
        </section>

        <section className={styles.row} aria-labelledby="credits-material">
          <h2 id="credits-material" className={styles.rowTitle}>Question material</h2>
          <div className={styles.body}>
            <p>
              Selected questions from Mu Alpha Theta materials are reproduced or
              adapted with written permission from{" "}
              <a href="https://mualphatheta.org/" rel="noreferrer">
                Mu Alpha Theta, the National High School and Two-Year College
                Mathematics Honor Society
              </a>.
            </p>
            <p>
              The Florida Association of Mu Alpha Theta (FAMAT) provided the questions and
              official solutions for the 18 topic tests from the 2026 State Convention across
              Mu, Alpha, and Theta. Each question credits its paper and original number.
              Mathematics Daily applied the contest corrections, clarified disputed questions,
              expanded the solutions, and redrew the figures. We also restored Calculus
              Individual question 26 for practice by specifying the missing time units.
            </p>
            <p>
              The 2025 FAMAT State Convention provided 18 topic tests and their worked
              solutions, six each for Mu, Alpha, and Theta. We checked the contest errata
              and accepted disputes, redrew the diagrams, and expanded the explanations.
              The practice version of Calculus Individual question 17 uses consistent units.
              Limits &amp; Derivatives question 17 also appeared on the 2024 January Regional
              Calculus Individual test as question 23. It appears once in the bank as Mu 434.
              The Integration paper credits Tom Wu for the technique in question 30.
              The Alpha Complex Numbers solutions credit{" "}
              <a href="https://www.youtube.com/watch?v=bOXCLR3Wric" rel="noreferrer">
                3Blue1Brown
              </a>{" "}
              for inspiring question 30.
            </p>
            <p>
              The 2022 Calculus and Precalculus Individual tests and solutions come from the
              January Buchholz Statewide Invitational, the February AHS-PB Statewide Invitational,
              and the January, February, and March FAMAT Regionals. We used the contest errata,
              adapted disputed and withdrawn questions for practice, expanded the explanations,
              and redrew the figures. Each question credits its original paper and number.
            </p>
            <p>
              The 2023 Precalculus Individual questions and solutions come from the January,
              February, and March FAMAT Regionals, the February NSU Statewide, and the March
              Buchholz Statewide. Each question lists the original paper and question number.
              Mathematics Daily clarified ambiguous wording, corrected errors, expanded the
              solutions, and redrew the figures.
            </p>
            <p>The 2023 Calculus Individual problems and official solutions come from the January, February, and March FAMAT Regionals, the February NSU Statewide, and the March Statewide. Each question lists the original competition and problem number. Mathematics Daily corrected errors and expanded explanations for practice.</p>
            <p>The 2023, 2024, and 2025 Alpha Individual papers and solutions come from the FAMAT State Conventions. The 2024 Precalculus Individual papers come from the January and March FAMAT Regionals, January Invitational, C. Leon King High School Statewide, and March NSU Statewide.</p>
            <p>Mathematics Daily wrote the 2024 January Regional solutions and adapted the other supplied solutions and diagrams for practice. The January Invitational and King errata informed corrections to disputed and withdrawn questions.</p>
            <p>2025 Precalculus Individual questions and solutions are credited to the January, February, and March FAMAT Regionals, Chiles Statewide, C. Leon King High School Statewide, and March NSU Statewide. Each question lists its original paper and number. Mathematics Daily adapted disputed items and expanded solutions for practice.</p>
            <p>
              The 2025 Algebra 2 Individual questions and solutions come from the January, February,
              and March FAMAT Regionals, Chiles Statewide, C. Leon King High School Statewide,
              and March NSU Statewide. We used the revised Chiles problem 9 and adapted King
              problem 23 for practice after its withdrawal. Each question credits its original paper and number.
            </p>
            <p>
              The 2024 Algebra 2 Individual questions and solutions come from the January, February,
              and March FAMAT Regionals, the BC / AHS-PB Statewide Invitational, C. Leon King High School
              Statewide, and March NSU Statewide. We applied the published corrections, expanded the
              solutions, and redrew the diagrams. NSU problem 22 was withdrawn without a question in
              the supplied paper, so the original numbering skips from 21 to 23.
            </p>
            <p>
              The 2023 Algebra 2 Individual questions and solutions come from the January, February,
              and March FAMAT Regionals and the February NSU Statewide. The 2022 sets come from the
              January Invitational, February AHS-PB Invitational, and February and March FAMAT Regionals.
              Mathematics Daily clarified wording, corrected errors, expanded the solutions, and redrew
              the diagrams. Each problem lists its original competition and question number.
            </p>
            <p className={styles.independence}>
              Mathematics Daily is an independent educational project and is not
              affiliated with, sponsored by, or endorsed by Mu Alpha Theta.
            </p>
          </div>
        </section>
      </div>
    </LegalPage>
  );
}

