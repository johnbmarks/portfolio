// Home page: https://johnbmarks.github.io/portfolio/
// To change the wording, edit the text between the tags below.

import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

// The "Selected work" list. To add a sample, copy a block and edit it.
// Links need /portfolio twice: once for the site address, once for the section.
const samples = [
  {
    type: 'Developer documentation',
    title: 'Gemini APU password cracking API',
    description:
      'REST API reference for a Wi-Fi password recovery tool running on the GSI Gemini APU.',
    to: '/portfolio/portfolio/developer-docs/gsi-password-cracking-api',
  },
  {
    type: 'Product documentation',
    title: 'Getting started with Axonius SaaS Management',
    description: 'A getting-started overview of a SaaS management platform.',
    to: '/portfolio/portfolio/product-docs/axonius-getting-started',
  },
  {
    type: 'White papers and briefs',
    title: 'GSI Elasticsearch k-NN plugin',
    description:
      'Excerpt from an application brief about vector similarity search in Elasticsearch.',
    to: '/portfolio/portfolio/white-papers/gsi-elasticsearch-brief',
  },
  {
    type: 'Standards and processes',
    title: 'Technical documentation creation and review guide',
    description:
      'The process for creating, reviewing, approving, and publishing technical documentation.',
    to: '/portfolio/portfolio/processes-standards/documentation-review-guide',
  },
];

function HomepageHeader() {
  return (
    <header className={styles.hero}>
      <div className="container">
        <Heading as="h1" className={styles.name}>
          John Marks
        </Heading>
        <p className={styles.thesis}>
          Senior technical writer who identifies business problems and process
          gaps, and solves them with{' '}
          <span className={styles.marked}>
            clear documentation, processes, and standards.
          </span>
        </p>
        <div className={styles.buttons}>
          <Link className={styles.primaryButton} to="/portfolio">
            View my portfolio
          </Link>
          <Link className={styles.secondaryButton} to="/resume">
            Resume
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  return (
    <Layout
      title="Senior technical writer"
      description="Portfolio of John Marks, senior technical writer">
      <HomepageHeader />
      <main className={`container ${styles.work}`}>
        <Heading as="h2">Selected work</Heading>
        <ul className={styles.samples}>
          {samples.map((item) => (
            <li key={item.to}>
              <Link className={styles.sample} to={item.to}>
                <span className={styles.sampleType}>{item.type}</span>
                <span>
                  <span className={styles.sampleTitle}>{item.title}</span>
                  <span className={styles.sampleText}>{item.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </Layout>
  );
}
