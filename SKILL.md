---
name: focal
description: Design, build, redesign or visually review websites of any kind. Use for website structure, art direction, typography, color, imagery, responsive layouts, interactions or browser-based design review, with or without inspiration sites, screenshots or videos.
---

# Focal

## 1. Ask about inspiration first

Start a new brief by asking once in the user's language.

> Do you have two or three websites you like? One might have the right structure, another the right feel, and another a section or interaction you like. Screenshots and short clips help too. This is optional. I can research examples myself.

Use references already supplied. Skip intake when the user declined questions or is continuing an existing task. While they decide, inspect permitted project context. Silence on this optional question need not block work.

Identify who will use the site, what they came to read, explore, create or do, which content is real, and what must stay intact. Understand routes, data, devices, visual preferences, constraints and the allowed scope. Preserve user edits. For a critique, plan or focused change, deliver only the requested work.

## 2. Use the available tools

Claude Code and Codex share these instructions. Resolve linked guides and scripts relative to this SKILL.md. Use the host's browser, file, shell and image capabilities as available. A named skill does not guarantee access to a tool. Never claim a capture, generation or test that did not run.

These companions are **optional but heavily used**. Match installed skills by name or local alias. For relevant missing skills, ask once with the corresponding links below. For example, “Would you like to get these optional skills from their repositories? I can continue without them.” Flag private access. Respect a prior decision to skip setup or questions. **Never install or update skills or their dependencies unless the user explicitly requests it.**

Invoke applicable installed companions through the host's skill mechanism or read their installed SKILL.md. Use the name the host exposes, such as `/impeccable` in Claude Code or `$impeccable` in Codex. If a companion does not fit the task, follow the matching guide here. Keep the user's brief and existing conventions in charge.

1. [`design-taste-frontend`](https://github.com/Leonxlnx/taste-skill/tree/main/skills/taste-skill) — explore visual directions and inspect page composition when appropriate.
2. [`ux-writing`](https://github.com/content-designer/ux-writing-skill) — hierarchy, headings, labels, instructions and feedback.
3. [`imagegen`](https://github.com/openai/skills/tree/main/skills/.system/imagegen) — produce imagery if needed and supported. Start the prompt record before any call.
4. [`impeccable`](https://github.com/pbakaus/impeccable) — critique layout, hierarchy, color, motion and final details.
5. [`reel-inspector`](https://github.com/nate-chambers/reel-inspector) — study supplied clips before design decisions. Private repository. A visual-only fallback is in [Research](references/research.md).

## 3. Study how relevant sites work

Follow [Research](references/research.md). Inspect supplied references, first views, full scrolls, mobile layouts and meaningful interaction states. Find a site with similar content or behavior, then look for visual inspiration outside its category. Browse [Layers](https://www.getlayers.ai/) and open several relevant examples for section ideas. For video, compare timestamped frames before, during and after each change. Record what each reference teaches, the proposed translation and how to test it. Respect requests to work offline or skip research.

## 4. Choose structure and visual direction together

Use [Direction and copy](references/direction.md). For each distinct page type, identify the first useful content, the relationship between items and the state the visitor should be able to return to. Decide whether the opening should be a title, image, search field, index, reading surface, live workspace or another form. A hero, a button and a sequence of sections are all optional.

Sketch competing arrangements around real content. Set typography, palette, spacing, image treatment and motion. Choose by fit at phone and desktop sizes. Vary composition where the content changes and repeat it where people rely on predictability. Test short and long content, sparse and dense states.

## 5. Compose imagery when it serves the site

Read [Photography and prompt records](references/photography.md) before any generation or edit. Save the **exact submitted text** of each attempt as it happens. Preserve authentic source material. Use realistic light, restrained bloom, distinct textures and deliberate space for live type where relevant. Check the crop and silhouette on different screens. The optional [two-image study](references/composition-study.md) illustrates selective overlap. Skip decorative art when a diagram, actual interface, text or data carries the idea better.

## 6. Build, critique and verify

Follow [Build and review](references/build-review.md). Work in the project's stack and preserve established interfaces. Compare a first pass with a deliberate refinement at matching sizes. Exercise representative paths, keyboard, touch, accessibility, loading and errors. Check the build and any authorized preview. Return to the relevant companions for the second pass. An automated report cannot replace looking at the rendered page. Keep publishing and external changes within authorization.

## 7. Deliver the work and end with exact prompts

Report what changed, where to see it, checks actually run, assumptions and limitations. Link relevant screenshots, the local reference gallery and any remaining issues. Keep the explanation proportionate.

**End every turn that generated or edited images with a final “Exact image prompts” section.** Label each call by asset, attempt, disposition, operation and references. Paste each submitted input verbatim in a separate fenced block in call order, including rejected attempts and retries. Keep metadata outside. Include a lossless record when possible. If response limits prevent full inline text, end with a link to the complete file. Separate tool-revised wording from submitted input. Never reconstruct missing wording. Distinguish inherited assets and unexecuted proposals. If no image calls were made, say so briefly in the design handoff.
