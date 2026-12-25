import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

const STRIPE_CLASSES = [
  styles.stripeMint,
  styles.stripeYellow,
  styles.stripeCoral,
  styles.stripeSky,
  styles.stripeLavender,
];

function CourseCard({course, index}) {
  const stripeClass = STRIPE_CLASSES[index % STRIPE_CLASSES.length];
  const courseNumber = String(index + 1).padStart(2, '0');

  return (
    <Link className={styles.courseCard} to={`/courses/${course.slug}`}>
      <div className={`${styles.cardStripe} ${stripeClass}`}>
        <span className={styles.stripeLabel}>Course {courseNumber}</span>
        {course.level ? (
          <span className={styles.badge}>{course.level}</span>
        ) : null}
      </div>
      <div className={styles.cardBody}>
        <div>
          <Heading as="h3" className={styles.courseTitle}>
            {course.title}
          </Heading>
          <p className={styles.courseDescription}>{course.description}</p>
        </div>
        <div className={styles.courseFooter}>
          <span className={styles.courseLink}>Start reading</span>
          <span className={styles.courseArrow} aria-hidden="true">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  const courses = siteConfig.customFields?.courses ?? [];

  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <header className={styles.hero}>
        <div className="container">
          <div className={styles.heroInner}>
            <span className={styles.eyebrow}>
              Open notes · Built to be re-read
            </span>
            <Heading as="h1" className={styles.heroTitle}>
              Learn it clearly.{' '}
              <span className={styles.highlight}>Remember it</span> later.
            </Heading>
            <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
            <div className={styles.heroActions}>
              {courses.length > 0 ? (
                <Link
                  className="button button--primary button--lg"
                  to={`/courses/${courses[0].slug}`}>
                  Start {courses[0].title} →
                </Link>
              ) : null}
              <Link
                className="button button--secondary button--lg"
                to="/discoveries">
                Read Discoveries
              </Link>
            </div>
          </div>

          <div className={styles.recipeStrip}>
            <div className={styles.recipeItem}>
              <span className={`${styles.recipeNumber} ${styles.recipeMint}`}>
                1
              </span>
              <div>
                <div className={styles.recipeTitle}>Plain language</div>
                <p className={styles.recipeText}>
                  Simple explanations without wall-of-text jargon.
                </p>
              </div>
            </div>
            <div className={styles.recipeItem}>
              <span className={`${styles.recipeNumber} ${styles.recipeYellow}`}>
                2
              </span>
              <div>
                <div className={styles.recipeTitle}>Real examples</div>
                <p className={styles.recipeText}>
                  Concrete walkthroughs plus common mistakes to skip.
                </p>
              </div>
            </div>
            <div className={styles.recipeItem}>
              <span className={`${styles.recipeNumber} ${styles.recipeCoral}`}>
                3
              </span>
              <div>
                <div className={styles.recipeTitle}>Quick quizzes</div>
                <p className={styles.recipeText}>
                  Hidden answers so you can test your memory first.
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <Heading as="h2" className={styles.sectionHeading}>
                Courses
              </Heading>
              <p className={styles.sectionDescription}>
                Pick a topic and jump straight in — no accounts, no streaks, no
                progress bars.
              </p>
            </div>
            <span className={styles.countPill}>
              {courses.length} {courses.length === 1 ? 'course' : 'courses'}
            </span>
          </div>

          {courses.length > 0 ? (
            <div className={styles.courseGrid}>
              {courses.map((course, index) => (
                <CourseCard
                  key={course.slug}
                  course={course}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <p style={{margin: 0}}>
                No courses yet. Add a folder inside <code>courses/</code> with a{' '}
                <code>course.json</code> file to list it here automatically.
              </p>
            </div>
          )}

          <div className={styles.discoveriesBox}>
            <div>
              <span className={styles.discoveriesBadge}>Short notes</span>
              <Heading as="h3" className={styles.discoveriesTitle}>
                Discoveries
              </Heading>
              <p className={styles.discoveriesText}>
                Bite-sized posts on new tricks, mental models, and small
                aha-moments worth saving before they slip away.
              </p>
            </div>
            <Link
              className="button button--secondary button--lg"
              to="/discoveries">
              Browse Discoveries →
            </Link>
          </div>
        </div>
      </main>
    </Layout>
  );
}
