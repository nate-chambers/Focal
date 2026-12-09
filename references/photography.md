# Photography, compositing and exact prompt records

## Save the input before making the call

Use the installed `imagegen` for original raster assets and authorized edits. If absent, use the environment's available image tool or approved existing assets. A skill file does not confer tool access. Never manufacture missing work or describe a proposed image as generated.

1. Make a private per-project prompt directory outside deployable files. Give every attempt its own immutable UTF-8 text file, e.g. `001-hero.txt`. Compose the **final tool input** once, including any appended composition, aspect, exclusions or edit instructions. Pass that same exact string to the tool. If possible use a shared variable to write and submit. Do not trim, reflow, correct punctuation, summarize, translate, or silently add a final newline. Verify the recorded string against the actual call.
2. Log every call in order, including variants, edits, rejected results and failures. Keep the operation, asset, attempt, reference identifiers, supplied image order, output path, explicit size, transparency, tool/model if known, and disposition outside the text. One call that yields four results has one prompt and four output IDs. Multiple calls using the same prompt still get separate entries. Name rejected attempts plainly.
3. Store provider rewrites separately, labeled “tool-revised”. Never substitute a revised prompt for the submitted prompt. Preserve exact text for any user-visible negative prompt fields separately. Do not include hidden instructions or access tokens in a prompt. Keep private prompts out of public sites and repositories. For inherited assets with no record use “original input unavailable”. Never infer a prompt from an image and call it exact.
4. Keep the working folder through review and handoff. Generate a lossless export, verify count and order against calls and map final assets back to attempts. End the reply with the original text for every image call. Preserve it even when a later tool edits or compresses the image. If response size prevents inline inclusion, link the complete raw records and index in the final section.

### Optional deterministic export

From the private folder, make a `manifest.json` array in submission order. Each `file` is a distinct relative .txt input adjacent to or beneath the manifest. Put settings and output identifiers in the descriptive strings, outside the prompt itself.

```json
[
  {"asset":"hero 01","operation":"generate, wide","status":"rejected, highlights clipped","references":"none","file":"001-hero.txt"},
  {"asset":"hero 02","operation":"edit, transparent","status":"used for hero-subject.webp","references":"hero 01, supplied logo excluded","file":"002-cutout.txt"}
]
```

Run `node "<skill>/scripts/prompts.mjs" manifest.json exact-image-prompts.md` with a new output name. The helper preserves the string, records byte count and SHA-256, and picks safe Markdown fences. Keep the .txt originals for exact final-newline handling. No helper makes image calls or retrieves prompts from chat history.

## Art-direct a family of images

Inventory source material first. Preserve supplied marks, photographs, maps, diagrams and screenshots where accuracy matters. Keep illustrations distinct from documentation of real people, places, events, interfaces or data.

Write the shot list before generating. For each asset write the concept, delivered aspect ratio, mobile crop, subject size, camera, light source, materials, foreground, action, intended overlap, blank areas and fallback. Decide which details must match across shots. Give related images a recognizable lighting direction, a small set of materials and consistent visual weight. Let a detail from the hero recur as a shadow, framing object or closing prop.

### How to construct the prompt

Lead with the specific physical scene. Describe the camera's height, angle and distance. Give objects a shape, surface, scale and condition. Name the source and direction of light and how it interacts with each material. Reserve negative space with approximate frame percentages and name details that must stay inside the mobile crop. Describe what can be cropped. Request clean art without headings, logos or UI when they will be rendered in code. Do not turn approximate prompt coordinates into claims about the generated result.

Illustrative prompt for a visual essay, never submitted.

> A wide editorial photograph for a visual essay on repairing ceramics. On the right, two hands steady an imperfect oatmeal-glazed bowl on a scratched oak workbench. A fine repaired line follows one crack from the rim downward. Camera at the height of the work surface, close enough to see fine clay specks. Soft side light from one high window on the right. A thin reflection follows the rounded rim, with a quiet contact shadow underneath. The left 43 percent is an undisturbed dark wall for live lettering. Keep the whole bowl within the middle-right half for a narrow crop. Natural exposure, slight glaze variation, fine detail in the shadows. No lettering, graphic overlays, artificial bloom, dust effects or luminous edges.

### The realism pass

Even an impossible subject can have plausible materials. Evaluate realism at the level of optics and materials.

- Compare a highlight on a leaf, on stone, on water and on plastic. A waxy surface can catch a small, sharp highlight. Moss should absorb much of the light. A glossy phone gets a broader window reflection. Each surface should respond differently.
- Look for light bleeding across silhouettes, fluorescent greens, halos, repeated droplets, ornamental sunbeams, glowing black levels, heavy HDR, plastic foliage, oversharpened borders and perfect repetition. Keep fine imperfections, dark undersides, uneven leaf sizes and recognizable midtones.
- If the picture looks synthetic, keep camera, framing, subject and copy space fixed. Change one lighting condition at a time. Ask for a broad directional source, controlled highlight rolloff, realistic exposure, subtle bounce, light surface variation and minimal bloom. Let strong interface colors carry most of the saturation. Inspect shadow detail and clipping before increasing contrast.
- Compare the candidate and previous image in the **same page**, at the same crop and viewport. Inspect native size, then thumbnail. Confirm the subject still separates from the background and essential details remain visible. Reject a technically sharp image if it competes with the intended reading order.

## Compose in layers

For a subject that weaves through type, obtain a clean background plate and a matching true-alpha foreground where feasible. Keep camera geometry, base dimensions, object position and light direction aligned. Verify there is no duplicate subject or checkerboard. With a single photograph, prefer simple text placement or a carefully isolated foreground detail. An RGB key can mistake reflections for foliage.

A useful stack from back to front is an edge extension, the plate, a single semantic headline, the isolated subject and a few raised letters. Only use this when it helps the idea. Use CSS isolation on the scene, decorative assets with empty alt and pointer events disabled, and one reading order. A transform, opacity or filter on the heading can trap raised children in a new stacking context. Check mid-animation as well as rest. Preserve legibility under selection, resizing and reduced motion.

Determine the overlap separately for phone, square tablet and desktop. Recompose before shrinking. Check the smallest text, essential controls, and roots or other physical contact points. For a related image series, separate matched square images allow independent retakes, alt handling and compression. A triptych can help establish a shared direction but can also make crops and loading brittle.

Preserve originals privately. Ship properly sized optimized images with explicit dimensions. Check alpha, download size and actual device sharpness. Keep the main image discoverable early, lazy-load below the fold as appropriate and avoid loading every large variant. Do not let decorative imagery delay an interaction or cause layout shifts.
