// Home page: https://johnbmarks.github.io/portfolio/
// To change the wording, edit the text between the tags below.

import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  return (
    <header className={styles.hero}>
      <div className="container">
        <Heading as="h1" className={styles.name}>
          John Marks
        </Heading>
        <p className={styles.tagline}>
          AI-assisted workflows. Clear process.{' '}
          <span className={styles.accent}>Human judgment.</span>
        </p>
        <div className={styles.buttons}>
          <Link className={styles.secondaryButton} to="/about">
            About me
          </Link>
          <Link className={styles.primaryButton} to="/portfolio/portfolio">
            See my work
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
      <main className={`container ${styles.content}`}>
        <Heading as="h2">What I do</Heading>
        <p>
          I'm a senior technical writer specializing in complex software, AI
          hardware, and developer platforms. I also establish documentation
          standards and review processes that help keep content accurate,
          consistent, and reliable.
        </p>

        <Heading as="h2">How this site works</Heading>
        <p>
          I run this site as a small documentation project. Every change goes
          through a pull request and three automated checks. I review the
          results before publishing.
        </p>
        <ul>
          <li>
            <strong>Style:</strong> Vale checks new text against my style rules.
          </li>
          <li>
            <strong>Spelling:</strong> codespell catches common misspellings.
          </li>
          <li>
            <strong>Links:</strong> Lychee checks that web links still work.
          </li>
        </ul>
        <p>
          I use Claude Code to help build and maintain the site, while retaining
          editorial control over its content. I've also added an{' '}
          <a href="/portfolio/llms.txt">
            <code>llms.txt</code>
          </a>{' '}
          file to help AI agents navigate the site's content.
        </p>
        <p>
          <Link to="https://github.com/johnbmarks/portfolio">
            See how it's built on GitHub
          </Link>
        </p>
      </main>
    </Layout>
  );
}
