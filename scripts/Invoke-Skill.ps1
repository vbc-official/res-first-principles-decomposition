<#
.SYNOPSIS
PowerShell runner for standalone skill repository res-first-principles-decomposition.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/res-first-principles-decomposition'
)

$ErrorActionPreference = 'Stop'
$SkillId = '452'
$SkillSlug = 'res-first-principles-decomposition'
$RepoUrl = 'https://github.com/vbc-official/res-first-principles-decomposition.git'

$RequiredInputs = @(
    @{ Field = 'Problem Statement'; Detail = 'Clear description of the goal, bottleneck, or high-cost system to re-evaluate.' },
    @{ Field = 'Current Solution or Status Quo'; Detail = 'How the problem is currently solved, including cost, time, and resource breakdowns.' },
    @{ Field = 'Stated Constraints'; Detail = 'List of perceived technical, regulatory, budget, or organizational limits.' },
    @{ Field = 'Target Objective'; Detail = 'Desired step-change outcome (e.g., 10x lower cost, 5x faster cycle, zero-defect reliability).' }
)
$Checklist = @(
    'Assumption audit table classifying every constraint as Hard (Immutable) or Soft (Conventional).',
    'Atomic decomposition and theoretical minimum (''should-cost'' / ''should-take'') calculation.',
    'Clean-slate solution architecture with quantified delta against the status quo.',
    'Risk-mitigated pilot plan preserving essential safeguards.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'First-Principles Problem Decomposition and Assumption Challenging'
            Category = 'Research, Learning & Critical Thinking'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
