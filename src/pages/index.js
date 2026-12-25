import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

function CourseCard({course}) {
  return (
    <Link className={styles.courseCard} to={`/courses/${course.slug}`}>
      <div>
        {course.level ? (
          <span className={styles.badge}>{course.level}</span>
        ) : null}
        <Heading as="h3" className={styles.courseTitle}>
          {course.title}
        </Heading>
        <p className={styles.courseDescription}>{course.description}</p>
      </div>
      <span className={styles.courseLink}>Open course →</span>
    </Link>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  const courses = siteConfig.customFields?.courses ?? [];

  return (
    <Layout
      title={siteConfig.title}
      description={siteConfig.tagline}>
      <header className={styles.hero}>
        <div className="container">
          <Heading as="h1" className={styles.heroTitle}>
            {siteConfig.title}
          </Heading>
          <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
          <div className={styles.heroActions}>
            {courses.length > 0 ? (
              <Link
                className="button button--primary button--lg"
                to={`/courses/${courses[0].slug}`}>
                Start with {courses[0].title}
              </Link>
            ) : null}
            <Link
              className="button button--secondary button--lg"
              to="/discoveries">
              Browse Discoveries
            </Link>
          </div>
        </div>
      </header>

      <main className={styles.section}>
        <div className="container">
          <Heading as="h2" className={styles.sectionHeading}>
            Courses
          </Heading>
          <p className={styles.sectionDescription}>
            Each course lives in its own folder with clear lessons, examples,
            common mistakes, and quick quizzes with hidden answers.
          </p>

          {courses.length > 0 ? (
            <div className={styles.courseGrid}>
              {courses.map((course) => (
                <CourseCard key={course.slug} course={course} />
              ))}
            </div>
          ) : (
            <p>
              No courses yet. Add a folder inside <code>courses/</code> with a{' '}
              <code>course.json</code> file to list it here automatically.
            </p>
          )}

          <div className={styles.discoveriesBox}>
            <div>
              <Heading as="h3" className={styles.discoveriesTitle}>
                Discoveries
              </Heading>
              <p className={styles.discoveriesText}>
                Short posts on new things I learn — handy tricks, mental models,
                and tiny insights worth remembering.
              </p>
            </div>
            <Link className="button button--outline button--primary" to="/discoveries">
              Read Discoveries
            </Link>
          </div>
        </div>
      </main>
    </Layout>
  );
}
