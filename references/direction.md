# Art direction for the site in front of you

## Read the content before choosing a layout

Collect representative material and its limits. Look at a real article, the longest title, the smallest screen, a full dataset, a missing image, a deep link or a first-time state. Identify which facts, relationships and controls people must see together. Preserve content hierarchy, accessibility, URLs and data contracts when redesigning.

Write a sentence for each page type. Who arrives here, what are they trying to understand or change, and what context must survive when they leave and return? Reading a complete essay or quietly exploring an image can be the entire purpose.

| Site or page | Start with | Preserve as the user moves | Stress test |
|---|---|---|---|
| Essays, journals, news | Title, authorship, date and the opening thought | Reading position, captions, links, related material | Long title, footnote round trip, text zoom |
| Documentation or learning | The answer, concept or first step, with a route through the topic | Current section, version and code context | Deep anchor, narrow example, out-of-order entry |
| Collection, archive, directory | A recognizable sample and a way to browse | Query, filters, sorting and position | No results, absent thumbnail, return from detail |
| Community or discussion | Topic, authorship, recency and context | Reply relationships and unread or draft state | Deep threads, long names, removed posts |
| Interactive tool or dashboard | The working surface, current state and relevant controls | Selection, units, edits and undo where supported | Slow data, error recovery, large values, keyboard use |
| Exhibition or visual story | A focal subject, opening line or deliberate transition | Orientation, pacing and an accessible alternative | Portrait crop, reduced motion, images unavailable |

Mix patterns by route. An archive can have an atmospheric opening and a highly regular search result page. A tool may need exactly one screen. Never pad a short task to manufacture a scroll.

## Find a style, then test it

1. Inventory distinguishing details. Look for the texture of a material, patterns in the data, an unusual word, geography, a time period, the scale of the work or familiar conventions worth keeping.
2. Use `design-taste-frontend` where its scope fits. If it provides a direction draw, supply real constraints, inspect the alternatives and record the chosen direction or seed. Otherwise sketch two or three genuinely different readings of the same material. Change the layout logic, type hierarchy and image scale together. A palette swap alone tells little.
3. For each direction, name a dominant element, secondary element, area of rest, recurring visual cue and the first thing the visitor understands. Choose a reference for structure and another for visual treatment. Keep a reason for each transfer. Avoid importing reference copy or a whole composition.
4. Compare the strongest two directions using the same real content at phone and desktop widths. Judge legibility, orientation, visual character, ease of movement and fit with the subject. Prefer the direction that also works on the hardest interior page.

## Compose the opening

**Object-centered hero.** Give a distinctive subject room to stand on its own. Start with a silhouette at thumbnail size. Position its visual center, which can differ from the image midpoint. Decide where weight, contact, shadow and empty space sit. Try a wide word behind it, a title beside it and an image with a simple caption. Keep one readable HTML heading. Let a few edges cross noncritical strokes if the depth helps. Preserve distinctive features and readable words on mobile by changing the crop, line breaks and layer order. See [photography](photography.md).

**Text-led opening.** Set a real title, introduction and representative paragraph first. Choose a reading measure, paragraph rhythm, caption style and link treatment before adding decoration. Let the page title explain where the visitor is. A longer headline may be useful when the subject needs precision.

**Browse or work surface.** Put the content, query, selection or main control within reach. Use consistent geometry for repeated items and familiar navigation. Keep labels near the objects they describe. Leave room for long results, keyboard focus, errors and status. Avoid ornamental openings that push the task out of view.

## Type and wording

Use `ux-writing` for the text people navigate by. Test heading outlines without pictures, and controls without surrounding explanation. Prefer names the audience recognizes. Distinguish a draft from a saved change, an empty collection from a failed request and an estimate from a fact. Use the user's actual terminology and language. Preserve names, units, dates and authored text.

Set roles for display, reading, navigation, metadata and values as needed. A condensed display can fit large short words. A lighter italic can soften a connector. A single family with a strong range of weights can carry an entire interface. Use tabular numerals where alignment aids comparison. Test the actual fonts, fallback, languages, punctuation, counters and descenders. Check readable line length and leading on real paragraphs. Inspect line breaks at 320px, a square tablet and a wide desktop. Never depend on manually inserted breaks that fail when content changes.

## Color and light

- Start with a neutral value study. Mark the first read, second read, quiet background and essential boundaries. Squint at the page. If two areas of equal brightness fight for attention, change area, value or position before adding hues.
- Extract a palette from the subject or references. Assign surfaces, text, accent, links, focus and semantic states. Try a near-neutral field with one saturated subject, a warm/cool pair or closely related tones separated by value. Inspect the result in grayscale and in each supported theme.
- On an image-led page, connect an accent across a word, a physical reflection and a small graphic detail where appropriate. Leave parts of the image in natural shadow. If every edge glows, reduce bloom and restore texture. On data-heavy pages reserve strong color for meaningful differences. Keep category colors consistent across views. Pair status colors with labels or shapes.
- Test text contrast on the actual crop at its lightest and darkest points. Check links, hover, keyboard focus, selected, disabled and error states. Keep essential meaning available without color.

## Sections, rhythm and critique

Sketch the whole scroll as narrow strips. Give each region a purpose, dominant shape, density, alignment, interaction and transition. A gallery can change scale as a reader enters a detail. An explanation can share an edge with a numbered sequence. A quiet passage can separate two image-heavy chapters. A technical reference may use the same section structure throughout for reliable scanning.

Use `impeccable` for a second pass. Use context, bolder, layout, colorize, craft-floor and detection tools when supported and appropriate. Does repeated geometry help comparison or merely fill space? Did a new background color mask an unchanged layout? Did a decorative treatment make a control look inactive? Does the page still work after removing animation? Change the weakest relationship, capture it again and explain the observable difference.
