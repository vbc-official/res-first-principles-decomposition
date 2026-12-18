#!/usr/bin/env python3
"""Python runner and input validator for res-first-principles-decomposition."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
