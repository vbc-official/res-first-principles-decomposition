import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "452",
  "slug": "res-first-principles-decomposition",
  "title": "First-Principles Problem Decomposition and Assumption Challenging",
  "description": "Breaks complex problems down to their irreducible physical, economic, or logical truths, audits inherited assumptions, and reconstructs novel solutions from the ground up.",
  "category": "Research, Learning & Critical Thinking",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Problem Statement",
      "detail": "Clear description of the goal, bottleneck, or high-cost system to re-evaluate."
    },
    {
      "field": "Current Solution or Status Quo",
      "detail": "How the problem is currently solved, including cost, time, and resource breakdowns."
    },
    {
      "field": "Stated Constraints",
      "detail": "List of perceived technical, regulatory, budget, or organizational limits."
    },
    {
      "field": "Target Objective",
      "detail": "Desired step-change outcome (e.g., 10x lower cost, 5x faster cycle, zero-defect reliability)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Inventory Current Assumptions",
      "actions": [
        "List every explicit and implicit assumption embedded in the current approach (materials, steps, roles, pricing, regulations).",
        "Trace where each assumption originated (historical limitation, vendor default, or copied convention)."
      ]
    },
    {
      "stepTitle": "Classify Hard vs. Soft Constraints",
      "actions": [
        "Test each assumption against physical laws, mathematical limits, and binding legal mandates.",
        "Label non-binding habits, preferences, and legacy workarounds as removable 'soft constraints'."
      ]
    },
    {
      "stepTitle": "Decompose to Fundamental Elements",
      "actions": [
        "Break the system into atomic inputs: raw materials, compute cycles, human minutes, energy, or information transfers.",
        "Calculate the theoretical minimum cost or time required by physics/math alone (the 'should-cost' floor)."
      ]
    },
    {
      "stepTitle": "Reconstruct from the Ground Up",
      "actions": [
        "Design 2-3 clean-slate architectures using only the atomic elements and hard constraints.",
        "Compare each clean-slate design against the theoretical minimum floor and the current status quo."
      ]
    },
    {
      "stepTitle": "Stress-Test and Transition Plan",
      "actions": [
        "Identify which soft constraints actually protect hidden edge cases (safety, compliance, UX trust) before removing them.",
        "Define a pragmatic pilot or migration path from the status quo to the first-principles design."
      ]
    }
  ],
  "rules": [
    "Theoretical Floor Ratio: Efficiency Gap = (Current Cost or Time) / (Theoretical Minimum Floor); ratios > 5x signal high first-principles opportunity.",
    "Constraint Proof Rule: No constraint may be labeled 'hard' without citing the specific physical law, mathematical theorem, or statute enforcing it.",
    "Chesterton's Fence Check: Before deleting any legacy step, document the original risk it mitigated and verify whether that risk still exists."
  ],
  "pitfalls": [
    "Confusing industry consensus or vendor pricing with immutable laws of physics.",
    "Deleting a legacy safeguard without realizing it prevents a rare but catastrophic failure mode.",
    "Stopping at criticism of the status quo without synthesizing a concrete, buildable alternative."
  ],
  "checklist": [
    "Assumption audit table classifying every constraint as Hard (Immutable) or Soft (Conventional).",
    "Atomic decomposition and theoretical minimum ('should-cost' / 'should-take') calculation.",
    "Clean-slate solution architecture with quantified delta against the status quo.",
    "Risk-mitigated pilot plan preserving essential safeguards."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
