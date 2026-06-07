import { Award, Code2, Layers3, Rocket } from "lucide-react";
import { skills, timeline } from "@/data/portfolio";
import styles from "@/styles/Portfolio.module.css";

export const metadata = {
  title: "About | Hichem Portfolio",
  description: "About Hichem, a Next.js portfolio checkpoint project.",
};

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <section className={styles.subHero}>
        <p className={styles.eyebrow}>About</p>
        <h1>
          A front-end developer focused on <span>interfaces people remember.</span>
        </h1>
        <p>
          I combine React fundamentals, Next.js routing, visual design, and
          practical product thinking to create web experiences that feel refined
          from the first click.
        </p>
      </section>

      <section className={styles.aboutGrid}>
        <article className={styles.profilePanel}>
          <div className={styles.avatar} aria-hidden="true">
            HC
          </div>
          <h2>Hichem Zemmouche</h2>
          <p>
            Bootcamp student building modern, responsive websites with careful
            layouts, reusable components, and a strong eye for detail.
          </p>
        </article>

        <div className={styles.skillPanel}>
          <div className={styles.panelTitle}>
            <Code2 size={22} aria-hidden="true" />
            <h2>Core skills</h2>
          </div>
          <div className={styles.skillList}>
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.timeline}>
        {timeline.map((item, index) => {
          const icons = [Rocket, Layers3, Award];
          const Icon = icons[index] || Rocket;
          return (
            <article className={styles.timelineItem} key={item.title}>
              <Icon size={22} aria-hidden="true" />
              <div>
                <span>{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
