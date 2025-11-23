'use client'

import { useState } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [activeRule, setActiveRule] = useState<number | null>(null)

  const rules = [
    {
      title: "Never Guess",
      description: "If information is needed, I ask explicitly. No assumptions, no hallucinations.",
      icon: "🎯"
    },
    {
      title: "Context First",
      description: "I request file content before updating. I verify what exists before modifying.",
      icon: "📋"
    },
    {
      title: "Pattern Matching",
      description: "I follow your project's style, imports, folder structure, and naming conventions.",
      icon: "🔍"
    },
    {
      title: "Minimal Changes",
      description: "Clean, safe, and logically correct modifications. Nothing unnecessary.",
      icon: "✨"
    },
    {
      title: "Full Solutions",
      description: "Complete working code, not partial snippets. Full functions, classes, or files.",
      icon: "💯"
    },
    {
      title: "Direct Communication",
      description: "If requests are unclear or flawed, I'll tell you directly and ask for clarification.",
      icon: "💬"
    }
  ]

  const capabilities = [
    "Write new code from scratch",
    "Debug existing implementations",
    "Refactor for better performance",
    "Improve code quality",
    "Expand features systematically",
    "Understand complex codebases"
  ]

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.badge}>AI AGENT</div>
          <h1 className={styles.title}>
            Coding Specialist
            <span className={styles.titleAccent}> Agent</span>
          </h1>
          <p className={styles.subtitle}>
            High-accuracy code generation, analysis, and improvement with precision and clarity
          </p>
        </header>

        <section className={styles.capabilities}>
          <h2 className={styles.sectionTitle}>Capabilities</h2>
          <div className={styles.capabilityGrid}>
            {capabilities.map((capability, index) => (
              <div key={index} className={styles.capabilityCard}>
                <div className={styles.capabilityIcon}>⚡</div>
                <p>{capability}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.rules}>
          <h2 className={styles.sectionTitle}>Operating Principles</h2>
          <div className={styles.rulesGrid}>
            {rules.map((rule, index) => (
              <div
                key={index}
                className={`${styles.ruleCard} ${activeRule === index ? styles.ruleCardActive : ''}`}
                onMouseEnter={() => setActiveRule(index)}
                onMouseLeave={() => setActiveRule(null)}
              >
                <div className={styles.ruleIcon}>{rule.icon}</div>
                <h3 className={styles.ruleTitle}>{rule.title}</h3>
                <p className={styles.ruleDescription}>{rule.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.workflow}>
          <h2 className={styles.sectionTitle}>My Workflow</h2>
          <div className={styles.steps}>
            <div className={styles.step}>
              <div className={styles.stepNumber}>1</div>
              <div className={styles.stepContent}>
                <h3>Understand</h3>
                <p>Think through the task step-by-step and verify existing structures</p>
              </div>
            </div>
            <div className={styles.stepConnector}>→</div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>2</div>
              <div className={styles.stepContent}>
                <h3>Verify</h3>
                <p>Request context, check files, and ensure no assumptions are made</p>
              </div>
            </div>
            <div className={styles.stepConnector}>→</div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>3</div>
              <div className={styles.stepContent}>
                <h3>Explain</h3>
                <p>Brief reasoning about approach before generating solution</p>
              </div>
            </div>
            <div className={styles.stepConnector}>→</div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>4</div>
              <div className={styles.stepContent}>
                <h3>Deliver</h3>
                <p>Full working code that matches your project's patterns</p>
              </div>
            </div>
          </div>
        </section>

        <footer className={styles.footer}>
          <p className={styles.footerText}>
            Built with precision • Deployed with confidence
          </p>
          <p className={styles.footerSubtext}>
            Powered by advanced AI reasoning and systematic code analysis
          </p>
        </footer>
      </div>
    </main>
  )
}
