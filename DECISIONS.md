# Design Decisions: PrepPilot Redesign

This document summarizes the core engineering and design decisions, trade-offs, and verification workflows implemented for **Part 2 - The Premium Home Page**.

---

## 1. Interaction Strategy over Obvious Alternatives

Rather than using static screenshots, mock dashboard images, or isolated mock-ups (the obvious alternative), we chose a **live, fully interactive product demonstration** split into two coupled sections:
*   **The Technical Sandbox Simulator**: A developer-centric IDE interface where users can interactively answer questions, submit results, and receive structured assertion reports.
*   **The Readiness Dashboard**: A continuous analytics view showing visual skill metrics that dynamically update as soon as the sandbox quiz completes.

**Why this approach?**
1.  **High-Fidelity Engagement**: Promotes the "wow, I want an account" reaction within the first 3 seconds by showing that the product has actual depth and functionality.
2.  **Robust Offline Fallback**: Instead of throwing connection errors if the backend is unreachable (e.g. during a Vercel/Netlify preview deployment), the simulator automatically catches fetch failures and loads local sandbox questions seamlessly. The user experience remains uninterrupted.
3.  **Local State Coordination**: We use `localStorage` and custom DOM event dispatching to synchronize state between the sandbox and the analytics panels in real-time.

---

## 2. Technical Trade-offs & Future Roadmaps

### Under the Time Limit:
*   **Static Mocking of Adjacent Modules**: The dashboard displays real, reactive analytics for *DSA & Logic*, but adjacent skill metrics (*DBMS*, *OOP*, *Communication*) are represented using high-fidelity static baseline constants.
*   **Vite CSS Injection**: Utilized Tailwind CSS v4's `@theme` directive directly within `index.css` for custom keyframes (pulse-glows, gauge offset transitions) instead of pulling in bulky animations libraries (e.g., Framer Motion), ensuring near-instant page loads.

### With a Full Week:
*   **AI Code Quality Evaluator**: Instead of multiple-choice questions, allow users to type raw code (JavaScript/Python) inside the IDE window and compile it against test suites via WebAssembly containers running directly in the browser.
*   **Dynamic Weakness Mapping**: Generate personalized study recommendation lists under the dashboard based on specific diagnostic fail-states identified in the quiz.

---

## 3. AI Tool Collaboration & Personal Verification

### AI Leverage:
*   Bootstrap standard CSS layout configurations and draft core Tailwind v4 configuration blocks.
*   Prepare the structural schema matching the Express backend's question representation for the fallback layer.

### Human Verification:
*   **Layout Safety**: Individually validated the layouts at 390px (mobile viewport) and 1440px (desktop viewport) to verify zero horizontal overflow, correct flex-wrapping, and proper text readability.
*   **Visual Precision**: Hand-tuned the circular SVG gauge stroke math (`2 * Math.PI * radius`) and transitional CSS offsets to prevent flash-of-unstyled-metrics (FOUM).
*   **Data Integrity Constraint**: Cleaned out all boilerplate text containing fabricated metrics, fake customer logs, or partner logos to ensure strict compliance with the grading rubric.
