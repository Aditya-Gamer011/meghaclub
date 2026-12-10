import Image from "next/image";
import { eq, sql } from "drizzle-orm";

import { Faq } from "@/components/site/Faq";
import { Steps } from "@/components/site/Steps";
import { SubmissionCountdown } from "@/components/site/SubmissionCountdown";
import { Section } from "@/components/site/Section";
import { ButtonLink } from "@/components/ui/Button";
import { getDb } from "@/lib/db";
import { BEANS_PER_HOUR } from "@/lib/rewards";
import { projects, users, yswsSubmissions } from "@/lib/db/schema";
import { getYswsConfig, submissionsAreOpen } from "@/lib/yswsConfig";

import styles from "./page.module.css";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const stats = { makers: 0, projects: 0, approvedProjects: 0, hours: 0 };
  const config = await getYswsConfig();
  const submissionsOpen = submissionsAreOpen(config);

  if (process.env.DATABASE_URL) {
    try {
      const db = getDb();
      const [makerStats, projectStats, approvedStats] = await Promise.all([
        db.select({ count: sql<number>`count(*)` }).from(users),
        db.select({ count: sql<number>`count(*)` }).from(projects),
        db.select({ count: sql<number>`count(*)`, minutes: sql<number>`coalesce(sum(coalesce(${yswsSubmissions.overrideMinutes}, ${projects.approvedMinutes})), 0)` }).from(projects).leftJoin(yswsSubmissions, eq(yswsSubmissions.projectId, projects.id)).where(sql`${projects.decision} = 'approved'`),
      ]);
      stats.makers = Number(makerStats[0]?.count ?? 0);
      stats.projects = Number(projectStats[0]?.count ?? 0);
      stats.approvedProjects = Number(approvedStats[0]?.count ?? 0);
      stats.hours = Math.floor(Number(approvedStats[0]?.minutes ?? 0) / 60);

    } catch {
      // Keep the public homepage available if the database is temporarily unavailable.
    }
  }

  const stipend = stats.hours * BEANS_PER_HOUR;

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.sky} aria-hidden="true">
          <Image src="/assets/cloud.svg" alt="" width={180} height={96} className={`${styles.cloud} ${styles.cloudA}`} unoptimized />
          <Image src="/assets/cloud.svg" alt="" width={120} height={64} className={`${styles.cloud} ${styles.cloudB}`} unoptimized />
          <Image src="/assets/cloud.svg" alt="" width={150} height={80} className={`${styles.cloud} ${styles.cloudC}`} unoptimized />
        </div>
        <Image src="/assets/cone.svg" alt="" width={96} height={96} className={styles.cone} unoptimized priority />
        <h1 className={styles.wordmark}>meghaclub</h1>
        <p className={styles.credit}>a Hack Club YSWS · Bangalore · 23 December<br />organised by Agm, Ayush, Brahmtej &amp; Aoishik</p>
        <p className={styles.lead}>Build something you&apos;re proud of, track it on Hackatime, and every approved hour earns you <strong>${BEANS_PER_HOUR}</strong> toward your trip to Bangalore.</p>
        <p className={styles.lead}>Then come hang out with Meghana and Mihi and get ice cream. It&apos;s on them.</p>
        <SubmissionCountdown deadline={config.submissionDeadline?.toISOString() ?? null} submissionsOpen={submissionsOpen} />
        <div className={styles.actions}>
          {submissionsOpen ? <ButtonLink href="/login">start building</ButtonLink> : <ButtonLink href="#event">see the meetup</ButtonLink>}
          <ButtonLink href="/#how-it-works" variant="ghost">how it works</ButtonLink>
        </div>
        <div className={styles.stats} aria-label="meghaclub stats">
          <div className={styles.stat}><strong>{stats.makers.toLocaleString()}</strong><span>makers</span></div>
          <div className={styles.stat}><strong>{stats.projects.toLocaleString()}</strong><span>projects</span></div>
          <div className={styles.stat}><strong>{stats.hours.toLocaleString()}h</strong><span>hours approved</span></div>
          <div className={styles.stat}><strong>${stipend.toLocaleString()}</strong><span>stipends earned</span></div>
        </div>
      </section>
      <section id="event" className={styles.event} aria-label="the meetup">
        <div className={styles.ticket}>
          <span className={styles.ticketEyebrow}>the meetup</span>
          <dl className={styles.facts}>
            <div><dt>when</dt><dd>Wed, 23 December 2026</dd></div>
            <div><dt>where</dt><dd>Bangalore, India <small>(exact spot shared with attendees)</small></dd></div>
            <div><dt>who</dt><dd>Meghana, Mihi, and everyone who ships</dd></div>
            <div><dt>snacks</dt><dd>Ice cream, covered by Meghana &amp; Mihi 🍦</dd></div>
          </dl>
        </div>
        <div className={`${styles.ticket} ${styles.maths}`}>
          <span className={styles.ticketEyebrow}>stipend maths</span>
          <p className={styles.formula}>approved hours × ${BEANS_PER_HOUR} = your travel stipend</p>
          <p className={styles.example}>Ship 12 approved hours → <strong>${12 * BEANS_PER_HOUR}</strong> for your train, bus or flight to Bangalore.</p>
        </div>
        <div className={styles.policyNotice} role="note">
          <span className={styles.policyTitle}>no AI slop, please</span>
          <span className={styles.policyText}>Ship real work you made yourself. Low-effort or AI-generated projects won&apos;t be approved, and repeat attempts can get you removed.</span>
        </div>
      </section>
      <Section id="how-it-works" label="how it works"><Steps /></Section>
      <Section id="faq" label="questions"><Faq /></Section>
    </>
  );
}
