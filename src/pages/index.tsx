import type { ReactNode } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import HomepageFeatures from "@site/src/components/HomepageFeatures";
import Heading from "@theme/Heading";
import { ArrowRight, BookOpen, Terminal } from "lucide-react";

import styles from "./index.module.css";

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={styles.heroBanner}>
      <div className={styles.heroBackground} />
      <div className="container">
        <div className={styles.heroContent}>
          <div className={styles.badge}>
            <Terminal size={14} />
            <span>Python 3.12+ Ready</span>
          </div>
          <Heading as="h1" className={styles.heroTitle}>
            Master Python with
            <span className={styles.gradientText}> Confidence</span>
          </Heading>
          <p className={styles.heroSubtitle}>
            {siteConfig.tagline}. From basics to advanced algorithms, web
            frameworks, and data science — everything you need in one beautiful
            documentation.
          </p>
          <div className={styles.buttons}>
            <Link
              className={clsx("button button--lg", styles.primaryButton)}
              to="/docs/"
            >
              <BookOpen size={20} />
              Start Learning
              <ArrowRight size={18} />
            </Link>
            <Link
              className={clsx("button button--lg", styles.secondaryButton)}
              to="/docs/advanced-algorithms/graphs"
            >
              Explore Algorithms
            </Link>
          </div>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>15+</span>
              <span className={styles.statLabel}>Topic Categories</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>100+</span>
              <span className={styles.statLabel}>Code Examples</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>Free</span>
              <span className={styles.statLabel}>Forever</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title="Home"
      description="Comprehensive Python documentation and cheatsheet. Learn Python from basics to advanced topics including algorithms, web frameworks, and data science."
    >
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
