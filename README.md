# First-Principles Problem Decomposition and Assumption Challenging (Phân rã vấn đề theo tư duy nguyên bản và kiểm tra giả định)

> **Category / Danh mục:** Research, Learning & Critical Thinking | **Repository:** `vbc-official/res-first-principles-decomposition` | **License:** MIT

- **EN:** Breaks complex problems down to their irreducible physical, economic, or logical truths, audits inherited assumptions, and reconstructs novel solutions from the ground up.
- **VI:** **Phân rã vấn đề theo tư duy nguyên bản và kiểm tra giả định** - Phân tách bài toán phức tạp về các chân lý vật lý, kinh tế hoặc logic không thể giản lược thêm, kiểm toán các giả định mặc nhiên và tái thiết kế giải pháp đột phá từ gốc.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **First-Principles Problem Decomposition and Assumption Challenging** (**Phân rã vấn đề theo tư duy nguyên bản và kiểm tra giả định**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Breaking out of incremental 'industry best practice' thinking when existing solutions hit cost, speed, or scale ceilings.
- Evaluating a proposed product architecture, business model, or operational process built on unexamined legacy constraints.
- Diagnosing why a complex project feels stuck due to artificial bottlenecks or conflicting requirements.

**Sample Prompts (EN / VI):**
- *"Use `res-first-principles-decomposition` to execute First-Principles Problem Decomposition and Assumption Challenging for my current project."*
- *"Áp dụng skill `res-first-principles-decomposition` (Phân rã vấn đề theo tư duy nguyên bản và kiểm tra giả định) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for First-Principles Problem Decomposition and Assumption Challenging."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Axiomatic Grounding: Separate hard constraints (physics, math, statutory law) from soft conventions (habits, vendor norms, pricing tiers).
- Relentless Deconstruction: Strip away analogies ('we do it like Company X') until only fundamental inputs, costs, and causal mechanisms remain.
- Bottom-Up Recombination: Rebuild the solution strictly from verified truths to discover non-obvious shortcuts or step-function improvements.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Problem Statement** | Clear description of the goal, bottleneck, or high-cost system to re-evaluate. |
| **Current Solution or Status Quo** | How the problem is currently solved, including cost, time, and resource breakdowns. |
| **Stated Constraints** | List of perceived technical, regulatory, budget, or organizational limits. |
| **Target Objective** | Desired step-change outcome (e.g., 10x lower cost, 5x faster cycle, zero-defect reliability). |

**Sample JSON Payload (`input.json`):**
```json
{
  "Problem Statement": "<Clear description of the goal, bottleneck, or hi>",
  "Current Solution or Status Quo": "<How the problem is currently solved, including c>",
  "Stated Constraints": "<List of perceived technical, regulatory, budget,>",
  "Target Objective": "<Desired step-change outcome (e.g., 10x lower cos>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Inventory Current Assumptions
  - List every explicit and implicit assumption embedded in the current approach (materials, steps, roles, pricing, regulations).
  - Trace where each assumption originated (historical limitation, vendor default, or copied convention).

### Step 2: Classify Hard vs. Soft Constraints
  - Test each assumption against physical laws, mathematical limits, and binding legal mandates.
  - Label non-binding habits, preferences, and legacy workarounds as removable 'soft constraints'.

### Step 3: Decompose to Fundamental Elements
  - Break the system into atomic inputs: raw materials, compute cycles, human minutes, energy, or information transfers.
  - Calculate the theoretical minimum cost or time required by physics/math alone (the 'should-cost' floor).

### Step 4: Reconstruct from the Ground Up
  - Design 2-3 clean-slate architectures using only the atomic elements and hard constraints.
  - Compare each clean-slate design against the theoretical minimum floor and the current status quo.

### Step 5: Stress-Test and Transition Plan
  - Identify which soft constraints actually protect hidden edge cases (safety, compliance, UX trust) before removing them.
  - Define a pragmatic pilot or migration path from the status quo to the first-principles design.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Theoretical Floor Ratio: Efficiency Gap = (Current Cost or Time) / (Theoretical Minimum Floor); ratios > 5x signal high first-principles opportunity.
- Constraint Proof Rule: No constraint may be labeled 'hard' without citing the specific physical law, mathematical theorem, or statute enforcing it.
- Chesterton's Fence Check: Before deleting any legacy step, document the original risk it mitigated and verify whether that risk still exists.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Confusing industry consensus or vendor pricing with immutable laws of physics.
- [!] Deleting a legacy safeguard without realizing it prevents a rare but catastrophic failure mode.
- [!] Stopping at criticism of the status quo without synthesizing a concrete, buildable alternative.

### Verification Checklist
- [ ] Assumption audit table classifying every constraint as Hard (Immutable) or Soft (Conventional).
- [ ] Atomic decomposition and theoretical minimum ('should-cost' / 'should-take') calculation.
- [ ] Clean-slate solution architecture with quantified delta against the status quo.
- [ ] Risk-mitigated pilot plan preserving essential safeguards.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/res-first-principles-decomposition.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\res-first-principles-decomposition` (Windows) or `~/.gemini/config/plugins/res-first-principles-decomposition` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/res-first-principles-decomposition/` into `.agents/skills/res-first-principles-decomposition` or `.claude/skills/res-first-principles-decomposition`.

### Repository Layout / Cấu trúc tệp
```text
res-first-principles-decomposition/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/res-first-principles-decomposition/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
