#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="452"
SKILL_SLUG="res-first-principles-decomposition"
REPO_URL="https://github.com/vbc-official/res-first-principles-decomposition.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Problem Statement" "Clear description of the goal, bottleneck, or high-cost system to re-evaluate."
  printf '  - %s: %s\n' "Current Solution or Status Quo" "How the problem is currently solved, including cost, time, and resource breakdowns."
  printf '  - %s: %s\n' "Stated Constraints" "List of perceived technical, regulatory, budget, or organizational limits."
  printf '  - %s: %s\n' "Target Objective" "Desired step-change outcome (e.g., 10x lower cost, 5x faster cycle, zero-defect reliability)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Assumption audit table classifying every constraint as Hard (Immutable) or Soft (Conventional)."
  printf '%s\n' "2. [ ] Atomic decomposition and theoretical minimum ('should-cost' / 'should-take') calculation."
  printf '%s\n' "3. [ ] Clean-slate solution architecture with quantified delta against the status quo."
  printf '%s\n' "4. [ ] Risk-mitigated pilot plan preserving essential safeguards."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
