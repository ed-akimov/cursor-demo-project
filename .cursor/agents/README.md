# Project Subagents

This folder contains project-level Cursor subagents for the Qomp Club Demo quiz dashboard.

Subagents are different from skills:

- Skills in `.cursor/skills/` teach the main agent how to perform a repeatable workflow.
- Subagents in `.cursor/agents/` delegate work to a separate agent with its own context.

## Subagents in This Project

### `quiz-feature-analyst`

Use this before implementation when a request is still product-shaped: improve quiz discovery, adjust the quiz-taking flow, add scoring feedback, or clean up content quality.

It shows the classic subagent pattern of delegated investigation: a separate read-only agent studies the current product behavior and returns an implementation brief with likely files, acceptance criteria, tests, and risks.

### `change-reviewer`

Use this after the main agent has implemented a change.

It shows the classic subagent pattern of independent verification: a separate read-only agent reviews the diff, checks risks, and reports whether the work is ready.

## Teaching Contrast

A skill answers: "How should the main agent perform this known workflow?"

A subagent answers: "Can another agent independently investigate, review, or verify this while the main agent keeps its own context clean?"
