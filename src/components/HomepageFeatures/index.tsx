import type { ReactNode } from "react";
import clsx from "clsx";
import Heading from "@theme/Heading";
import {
  Rocket,
  BookOpen,
  Code2,
  Zap,
  GitBranch,
  Database,
} from "lucide-react";
import styles from "./styles.module.css";

type FeatureItem = {
  title: string;
  icon: ReactNode;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: "Beginner Friendly",
    icon: <Rocket className={styles.featureIcon} />,
    description: (
      <>
        Start from scratch with clear explanations of Python basics including
        variables, data types, and control flow. Perfect for newcomers.
      </>
    ),
  },
  {
    title: "Comprehensive Reference",
    icon: <BookOpen className={styles.featureIcon} />,
    description: (
      <>
        Cover all essential topics from functions and OOP to algorithms and file
        I/O. Everything you need in one place.
      </>
    ),
  },
  {
    title: "Practical Examples",
    icon: <Code2 className={styles.featureIcon} />,
    description: (
      <>
        Learn by doing with real code examples you can copy, modify, and run.
        Each concept includes working code snippets.
      </>
    ),
  },
  {
    title: "Advanced Algorithms",
    icon: <GitBranch className={styles.featureIcon} />,
    description: (
      <>
        Master complex algorithms including graphs, dynamic programming, trees,
        and backtracking with detailed implementations.
      </>
    ),
  },
  {
    title: "Web Frameworks",
    icon: <Zap className={styles.featureIcon} />,
    description: (
      <>
        Build modern web applications with Django, FastAPI, and Flask. From REST
        APIs to full-stack development.
      </>
    ),
  },
  {
    title: "Data Science",
    icon: <Database className={styles.featureIcon} />,
    description: (
      <>
        Analyze and manipulate data with Pandas. Master DataFrames, data
        cleaning, aggregation, and visualization.
      </>
    ),
  },
];

function Feature({ title, icon, description }: FeatureItem) {
  return (
    <div className={clsx("col col--4")}>
      <div className={styles.featureCard}>
        <div className={styles.iconWrapper}>{icon}</div>
        <div className={styles.featureContent}>
          <Heading as="h3" className={styles.featureTitle}>
            {title}
          </Heading>
          <p className={styles.featureDescription}>{description}</p>
        </div>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <Heading as="h2" className={styles.sectionTitle}>
            Everything You Need to Master Python
          </Heading>
          <p className={styles.sectionSubtitle}>
            From fundamentals to advanced topics, our documentation covers it
            all
          </p>
        </div>
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
