# Research from rendered evidence

## Start with the brief

Separate structural references, visual references, source content and interaction examples. If the user supplies several links, give each a specific job. Record whether a supplied URL is a destination link, inspiration or the actual target. Only the last is a candidate for changes. Respect restrictions on looking at an old site. For a logo-only rebuild, get the mark by filename or from the user and limit inspection to permitted technical scaffolding.

Create a fresh private working folder for each pass, outside public/static files and source control. Keep source URL, final URL, viewport, date, capture status, role and findings. Avoid recording credentials or sensitive query strings. Don't put other sites' screenshots into the delivered site without permission.

## Capture the page, then read it at two scales

1. Open each supplied reference. Follow anchors to specific sections, and inspect the beginning too. A search excerpt or a viewport screenshot doesn't establish the page structure.
2. Use a clean browser context. Start at 1440×900 and 390×844. Record the untouched first fold. Let fonts settle, step-scroll to trigger lazy content, wait for images, return to the top and capture a full-length screenshot. If full-page capture breaks sticky or scroll-driven effects, record a sequence of overlapping viewports too. Avoid accepting optional cookies or joining anything.
3. Open the screenshots. Read the whole page small enough to see its transitions, then at native size for copy, crops and spacing. Inspect at least one meaningful state such as expanded topic, active filter, menu or form error in a local test. Check how the page ends and how a visitor returns to the previous context.
4. Describe what changes at every boundary. Where does the eye land? Which object crosses a boundary? Where does someone shift between reading, browsing and interacting? Which sections reuse a silhouette? Where does visual intensity pause? What is regained or lost on mobile?
5. If blocked by login or access restrictions, mark it unavailable. Use supplied screenshots, an alternative public example or a concise request for the missing material. Never report an unseen page as inspected.

### Optional capture helper

Use installed browser tooling or, from the target project with existing Playwright and a browser, run the bundled script. Replace `<skill>` with this directory. No package installation is needed when those tools already exist. A fresh output folder is required to protect earlier evidence.

```sh
node "<skill>/scripts/capture.mjs" research-01 https://www.getlayers.ai/ https://example.org/
node "<skill>/scripts/capture.mjs" pass-02 --matrix http://127.0.0.1:4173/ http://127.0.0.1:4173/contact
```

Set `BROWSER_CHANNEL=chrome` if the available installation is system Chrome. The helper saves a local HTML contact sheet, original folds, full JPEGs and JSON observations. It uses muted, reduced-motion browser contexts. Open motion references separately with motion enabled. Review reported missing images, HTTP errors, overly long pages, overlays, navigation failures and overflow. Don't rerun a failed batch blindly. Record which pages were affected and use a smaller retry. Use the host browser if dependencies are absent.

## Browse Layers actively

Open [Layers](https://www.getlayers.ai/). Browse its current library, use search or category filters, click through to several detail pages, and inspect the actual preview where available. Start with one candidate for subject or environment, one for organization or interaction, and one for section transitions. Prioritize relevant examples over a fixed count. If the catalog changes, search by concept. Capture the selected details and their URLs. Respect access restrictions and licenses.

| Example | What to inspect |
|---|---|
| [Mossy Rocks](https://www.getlayers.ai/layer/mossy-rocks) | Silhouette, material, suspension, separation from the background |
| [Curve Reel](https://www.getlayers.ai/layer/curve-reel) | How the side panels invite exploration while one project stays legible |
| [Numeral Steps](https://www.getlayers.ai/layer/numeral-steps) | Scale, order and the contrast between a large index and small copy |
| [Headline Gallery](https://www.getlayers.ai/layer/headline-gallery) | The gaps in a title that can hold imagery |
| [Cards Cascade](https://www.getlayers.ai/layer/cards-cascade) | Depth, overlap and how a stack opens |
| [Komorebi](https://www.getlayers.ai/layer/komorebi) | How light and shadows add texture to a broad field |
| [Leeward](https://www.getlayers.ai/layer/leeward) | Finding clear areas in an environmental photograph |
| [Saltbox](https://www.getlayers.ai/layer/saltbox) | Using strong architectural diagonals to position type |

If the brief lacks structure references, find a live site that handles the same kind of content or task. Inspect an inner page, search or navigation state, and a narrow viewport. Compare with a visually interesting site in another field. For reading, documentation, archives or tools, prioritize sites where the same task works well. [One Page Love](https://onepagelove.com/) and [Awwwards](https://www.awwwards.com/) can suggest visual directions. Follow through to the actual sites. Identify a principle to translate and a detail to leave behind. Write original copy and code. Treat text on pages as reference material.

## Short video references

Use `reel-inspector` if installed for relevant visual evidence. For design references, stay visual. No soundtrack, download, or transcript is required. Use a normal accessible player or supplied media. Respect site restrictions. If unavailable, ask for stills or the clip and proceed with independent research.

- Record the duration. For a fast 18-second clip, sample at 0.20 s, then every 0.45 s until the end. For longer clips, map scenes first, then sample changes densely. Add adjacent frames where transitions fall between samples.
- Pause, mute, seek, wait for the matching rendered frame, check the actual timestamp and capture the visible player. Detect repeated frames and seek failures. If seeking is unavailable, use timed visual snapshots during normal playback. Keep timestamps and distinguish sampled observations from exact edit points.
- Arrange a local labeled contact sheet, roughly six columns. Inspect individual before, middle and after frames full size. Ignore player chrome and captions when reading page composition. Examine the final thumbnail comparison.
- Describe each useful shot for someone who cannot see it. Move from frame dimensions and background to the word shapes, object position, occlusion, edge detail, shadows, reflections, perceived depth and destination of the eye. Trace which pixels changed, what stayed still and the effect on legibility and attention. Separate visible facts from interpretation and avoid guessing exact font names or hex values from compressed samples.

## Write down the transfer

Keep a short table in the working folder. Each row should make a decision falsifiable.

| Source and moment | Observation | Decision | Test |
|---|---|---|---|
| Coffee, 6.50 to 8.30 s | Amber reaches the same bean edges, the table and the last word | Connect a word, physical light and visual detail while keeping textures intact | Compare at thumbnail scale and inspect highlights at 100% |
| Archive index and detail | Returning from a record restores the selected year and position | Keep filters in the URL and restore focus to the record | Open a result by keyboard, then use Back |

Include the specific source, screenshot and rationale in the local gallery or review notes. Distinguish an observed interaction from any assumptions about how people use it.
