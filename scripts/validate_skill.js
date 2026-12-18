#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
