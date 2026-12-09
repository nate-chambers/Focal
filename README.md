# Focal

Focal is a website design skill for **Claude Code and Codex**. It helps AI agents research visual references, choose a direction, build the site and check how it looks and works in a browser.

![Built to Grow — fern leaves weave through large cream and orange type above dark water](references/study/built.jpg)

## What Focal does

The first question is optional. Share a few websites, screenshots or short clips you like, or let the agent research examples. Focal separates what you like about each reference, from the way a page is organized to the way light falls on an object.

The work depends on what people come to do. A reading site needs comfortable type and a clear way back to the index. A collection needs useful filters and a sense of place. A tool needs legible controls and reliable feedback. An immersive story might open with an object that reaches through the title.

1. **Research.** Inspect full pages, mobile layouts, interactions and individual video frames. Browse [Layers](https://www.getlayers.ai/) for section ideas.
2. **Design.** Decide what belongs in the first screen. Choose type, color, imagery, spacing and motion around the content.
3. **Build.** Implement the requested pages and states in the project's existing stack.
4. **Review.** Compare screenshots, test real tasks with keyboard and touch, and revise what failed.
5. **Hand off.** Report what was tested and finish with the exact prompts for every image generated or edited.

## Use with Claude Code or Codex

The repository root is the skill. Place the whole folder, named `focal`, in the appropriate location. Keep `SKILL.md` directly inside `focal` with its supporting files. Use one location per agent.

| Agent | For one project | For your account | Invoke |
|---|---|---|---|
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/focal/` | `~/.claude/skills/focal/` | `/focal` |
| [Codex](https://developers.openai.com/codex/skills/) | `.agents/skills/focal/` | `~/.agents/skills/focal/` | `$focal` |

If Focal is already available, keep your existing setup. In a fresh session try either example.

```text
/focal Design a digital archive of field recordings. Make browsing by place and year easy on a phone.
```

```text
Use $focal to redesign the documentation site. Keep existing URLs and make long code examples easier to read.
```

Both agents read the same [SKILL.md](SKILL.md). The optional `agents/openai.yaml` supplies Codex display metadata. Browser and image tools depend on the agent's environment.

## Optional companions

These skills are heavily used when relevant. Focal asks about missing companions and can continue without them. It never installs or updates them unless explicitly asked.

| Skill | Role |
|---|---|
| [Design Taste](https://github.com/Leonxlnx/taste-skill/tree/main/skills/taste-skill) | Explore visual directions and inspect rendered pages |
| [UX Writing](https://github.com/content-designer/ux-writing-skill) | Headings, navigation, instructions and feedback |
| [ImageGen](https://github.com/openai/skills/tree/main/skills/.system/imagegen) | Create or edit imagery where supported |
| [Impeccable](https://github.com/pbakaus/impeccable) | Critique composition, color, hierarchy and interaction |
| [Reel Inspector](https://github.com/nate-chambers/reel-inspector) | Study supplied clips. This repository requires private access. |

## Guides and tools

- [Research](references/research.md) includes eight Layers studies, video sampling and an optional [Playwright capture tool](scripts/capture.mjs).
- [Art direction](references/direction.md) covers content structure, visual styles, object-centered heroes, typography and color.
- [Photography](references/photography.md) covers realism, layered subjects and the [exact prompt exporter](scripts/prompts.mjs).
- [Build and review](references/build-review.md) covers responsive behavior, accessibility, real interactions and testing.
- [Hero comparison](references/composition-study.md) shows how a change in lighting and type placement affected the image above.
