import type { Metadata } from "next";

import { Flow } from "@/components/flow";
import { Subpage } from "@/components/subpage";
import { links } from "@/content/site";

import styles from "./page.module.css";

export const metadata: Metadata = { title: "General principles" };

const praxis = {
  text: "Benefits of the praxis",
  versus: "Intentions behind the praxis",
};

const criticalAnalysis = [
  { text: "Interest by trigger" },
  { text: "Observation of a praxis" },
  praxis,
  { text: "Gaps & deficits", strong: true },
  { text: "Idea", faint: true },
  { text: "Expected benefits", versus: "Required resources", faint: true },
  { text: "Adjustment / Adaption", faint: true },
  { text: "Final solution", faint: true },
] as const;

const solutionFinding = [
  { text: "Interest by trigger" },
  { text: "Observation of a praxis" },
  praxis,
  { text: "Gaps & deficits" },
  { text: "Idea" },
  { text: "Expected benefits", versus: "Required resources" },
  { text: "Adjustment / Adaption" },
  { text: "Final solution", strong: true },
] as const;

const spontaneous = [
  { text: "Conscious or unconscious trigger" },
  { text: "Unusual practice / unguided experiment" },
  praxis,
  { text: "A random result", strong: true },
] as const;

const guided = [
  { text: "Conscious trigger (a starting point of interest)" },
  { text: "... (0-x steps of observation and analysis)" },
  { text: "An unusual approach" },
  { text: "... (0-x steps of reflection and adjustment)" },
  { text: "A subjectively fulfilling result", strong: true },
] as const;

export default function GeneralPrinciplesPage() {
  return (
    <Subpage theme="thinking" page="How I think" current={links.thinking}>
      <div className={styles.content}>
        <header>
          <h1>General principles</h1>
          <h2>Evolution of thinking</h2>
          <p>
            The following meta analysis is based on concepts from philosophy of
            language and Gilbert Ryle&apos;s philosophy of mind, and my own
            observations.
          </p>
          <ol className={styles.contents}>
            <li>
              <a href="#every-solution">1. Every solution fits a problem</a>
            </li>
            <li>
              <a href="#critical-analysis">
                2. Critical analysis: evolution of methods
              </a>
            </li>
            <li>
              <a href="#creativity">3. Spontaneous and guided creativity</a>
            </li>
          </ol>
        </header>

        <section id="every-solution">
          <h2>Every solution fits a problem</h2>
          <p>
            A fact or an assertion can be right or wrong, while an approach to a
            problem is only better or worse than others,{" "}
            <strong>depending</strong> on whether there are more effective
            concepts and techniques available.
          </p>
          <p>
            Every theory, every political concept fits a particular problem, a
            theoretical question or a cultural problem at least partially. The
            same is, of course, true for working methods and products.
          </p>
          <p>
            That&apos;s why, before discarding an approach, it is helpful to
            understand what it can and cannot do.
          </p>
          <p>
            Let me put it this way:{" "}
            <strong>every solution fits a problem</strong>, but not necessarily
            the problem it aimed to or claims to solve.
          </p>
          <p>
            By uncovering gaps in already developed methods, we drive conscious
            evolution of methods, theories and technologies.
          </p>
        </section>

        <section id="critical-analysis">
          <h2>Critical analysis: evolution of methods</h2>
          <p>
            Any <strong>conscious</strong> progress requires critical analysis.
            Conscious evolution is nothing other than solving an identified
            problem. Critical analysis examines the functionality of a method or
            theory in light of its context (such as its goals).
          </p>
          <div className={styles.flows}>
            <Flow title="Critical analysis" steps={criticalAnalysis} />
            <Flow title="Solution finding" steps={solutionFinding} />
          </div>
        </section>

        <section id="creativity">
          <h2>Spontaneous and guided creativity</h2>
          <p>
            Ok, that all sounds very dry. Is there really no room for creativity
            here?
          </p>
          <p>
            Quite the opposite. First of all, rational thinking is not the
            opposite of creativity. The unquestioning application of models and
            methods taught by others to arbitrary situations and problems:{" "}
            <strong>
              <em>that</em>
            </strong>{" "}
            is the opposite of creativity.
          </p>
          <p>
            Rational analysis, on the other hand, can very well be innovative
            and thus also an expression of creativity.
          </p>
          <p>So what is creativity?</p>
          <p>I distinguish between spontaneous and guided creativity.</p>
          <p>
            Spontaneous creativity is playful and does not require conscious
            observation and reflection, it just happens. Guided creativity
            presupposes a conscious problem, but it is nevertheless innovative
            in that it links problems, concepts, approaches to solutions in a
            new way.
          </p>
          <p>
            Therefore, yes, contrary to popular belief, you can be creative and
            rational at the same time.
          </p>
          <p>That&apos;s why thinking is so much fun!</p>
          <div className={styles.flows}>
            <Flow title="Spontaneous creativity" steps={spontaneous} />
            <Flow title="Guided creativity" steps={guided} />
          </div>
        </section>

        <p className={styles.thanks}>Thanx!</p>
      </div>
    </Subpage>
  );
}
