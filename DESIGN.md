---
name: 声迹实验室
description: Browser-local soundscape cleanup presented as an explainable field record.
colors:
  deep-ink: "#102b3f"
  signal-yellow: "#d8ff2f"
  vermilion: "#f05d3b"
  cool-paper: "#f3f6f4"
  bright-paper: "#fcfdfb"
  paper-shadow: "#e4eae7"
  ink-secondary: "#315165"
  rule: "#cbd6d1"
  rule-strong: "#91a49c"
  signal-muted: "#9ab817"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Segoe UI, Microsoft YaHei UI, Microsoft YaHei, sans-serif"
    fontSize: "clamp(40px, 5vw, 65px)"
    fontWeight: 740
    lineHeight: 1.08
    letterSpacing: "-0.055em"
  headline:
    fontFamily: "Segoe UI, Microsoft YaHei UI, Microsoft YaHei, sans-serif"
    fontSize: "clamp(26px, 3vw, 37px)"
    fontWeight: 730
    lineHeight: 1.18
    letterSpacing: "-0.045em"
  title:
    fontFamily: "Segoe UI, Microsoft YaHei UI, Microsoft YaHei, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Segoe UI, Microsoft YaHei UI, Microsoft YaHei, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.65
  navigation:
    fontFamily: "Segoe UI, Microsoft YaHei UI, Microsoft YaHei, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Cascadia Mono, Consolas, Courier New, monospace"
    fontSize: "9px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.08em"
  action:
    fontFamily: "Segoe UI, Microsoft YaHei UI, Microsoft YaHei, sans-serif"
    fontSize: "11px"
    fontWeight: 750
    lineHeight: 1
rounded:
  none: "0px"
components:
  button-primary:
    backgroundColor: "{colors.signal-yellow}"
    textColor: "{colors.deep-ink}"
    typography: "{typography.action}"
    rounded: "{rounded.none}"
    padding: "0 13px"
    height: "39px"
  button-secondary:
    backgroundColor: "{colors.deep-ink}"
    textColor: "{colors.bright-paper}"
    typography: "{typography.action}"
    rounded: "{rounded.none}"
    padding: "0 13px"
    height: "39px"
  navigation-link:
    textColor: "{colors.bright-paper}"
    typography: "{typography.navigation}"
    padding: "0 4px"
  upload-target:
    backgroundColor: "#f8faf8"
    textColor: "{colors.deep-ink}"
    rounded: "{rounded.none}"
    padding: "17px"
    height: "117px"
  preset-selected:
    backgroundColor: "{colors.signal-yellow}"
    textColor: "{colors.deep-ink}"
    rounded: "{rounded.none}"
    padding: "7px 6px 6px"
    height: "72px"
  stage-rail:
    backgroundColor: "{colors.deep-ink}"
    textColor: "{colors.bright-paper}"
    padding: "14px 0 0"
    width: "220px"
---

# Design System: 声迹实验室

## Overview

**Creative North Star: "The Environmental Soundwalk Sheet"**

The interface treats an audio-cleanup session like a field observation that can be replayed and checked. Cool survey paper carries the work surface; a deep-ink rail records the sequence; ruled lines, compact specimen labels and small state marks make the process legible without dressing it up as a generic analytics dashboard.

The tone is direct and instructional. The visual system gives the actual file and the two listening states the most room, while metadata stays compact and measured. Motion is reserved for processing feedback and small control responses; reduced-motion preferences are respected. Waveforms are drawn from the selected audio, never supplied as invented proof.

**Key Characteristics:**
- Field-sheet structure with a dark observation rail and ruled recording surface.
- Signal yellow marks the current step, selected preset and primary action.
- Vermilion marks caution and stamped course-prototype details.
- Square geometry and clear type hierarchy keep the tool practical.

## Colors

The palette pairs deep blue-green ink with high-visibility yellow, cool paper and a small vermilion warning mark.

### Primary
- **Deep Field Ink** (`{colors.deep-ink}`): Owns the top bar, process rail, primary text and structural controls.
- **Signal Yellow** (`{colors.signal-yellow}`): Identifies the selected cleanup preset, active process step and primary action.

### Secondary
- **Vermilion Stamp** (`{colors.vermilion}`): Reserved for caution, focus outlines and the small course-prototype stamp.
- **Muted Signal** (`{colors.signal-muted}`): Placeholder mark for an audio lane that has no processed result yet.

### Neutral
- **Cool Survey Paper** (`{colors.cool-paper}`): Main page ground.
- **Bright Recording Sheet** (`{colors.bright-paper}`): Primary working surface and audio controls.
- **Paper Shadow** (`{colors.paper-shadow}`): Small folded-corner detail and subtle tonal separation.
- **Secondary Ink** (`{colors.ink-secondary}`): Supporting title and explanatory text.
- **Rule** (`{colors.rule}`) and **Strong Rule** (`{colors.rule-strong}`): Form divisions, field borders and waveform guides.

**The Signal Mark Rule.** Yellow signals an actionable or selected state; do not scatter it as decoration.

## Typography

- **Display Font:** Segoe UI (with Microsoft YaHei UI, Microsoft YaHei, sans-serif fallbacks)
- **Body Font:** Segoe UI (with Microsoft YaHei UI, Microsoft YaHei, sans-serif fallbacks)
- **Label/Mono Font:** Cascadia Mono (with Consolas, Courier New, monospace fallbacks)

**Character:** The system sans keeps Chinese instructions familiar and readable; the compact monospaced labels distinguish measurement-like metadata without turning the whole interface into technical costume.

### Hierarchy
- **Display** (weight 740, `clamp(40px, 5vw, 65px)`, line-height 1.08): The opening statement, with tight tracking to make the two-line title read as one mark.
- **Headline** (weight 730, `clamp(26px, 3vw, 37px)`, line-height 1.18): Method and explanatory section headings.
- **Title** (weight 700, 19px, line-height 1.35): Work-surface section headings.
- **Body** (weight 400, 15px, line-height 1.65): Introductory and instructional copy.
- **Label** (weight 400, 9px, letter-spacing 0.08em): Short IDs, source tags, process codes and metadata.

**The Label-As-Measurement Rule.** Keep monospaced type on short identifiers and measurements; use the system sans for explanations and actions.

## Layout

The desktop content is centered at a maximum width of 1240px. The work surface is a two-part field sheet: a 220px observation rail beside a flexible recording sheet. The sheet's intake and settings align in two columns, followed by the before/after listening lanes. A single rhythm of compact ruled groups and larger section breaks keeps controls scannable.

At 980px, the intake and settings become a vertical sequence. At 700px, the observation rail becomes a three-step row, navigation reduces to the useful destinations, the audio comparison stacks, and the same controls remain full-width and touch-friendly. The file-picker action is the first task on mobile; processing and listening follow in sequence.

**The Intake-First Rule.** Keep file selection and the next required setup visible before explanatory material; do not make a visitor search for the first action.

## Elevation & Depth

The interface is mostly flat. Fine rules, tonal paper differences and the dark rail carry hierarchy; a single offset shadow separates the full work surface from the page. The shadow is structural rather than atmospheric and does not become a glow vocabulary.

### Shadow Vocabulary
- **Field-sheet lift** (`8px 9px 0 rgba(16, 43, 63, .11)`): A crisp offset under the full workspace only.

**The One-Lift Rule.** Use the offset shadow to lift the complete sheet, not to turn individual controls into floating cards.

## Shapes

Most geometry is square with one-pixel rules. The upload target uses a dashed rectangular boundary; the result stamp can tilt slightly; state dots are circular because they indicate status. The small folded corner on the course note is a paper cue, not a general card treatment.

## Components

### Buttons
- **Shape:** Square corners with a one-pixel structural border.
- **Primary:** Signal-yellow field with deep-ink text; 39px tall with 13px horizontal padding.
- **Secondary:** Deep-ink field with bright-paper text; use for downloading the generated WAV.
- **Hover / Focus:** A short, restrained lift and color change on hover; a visible vermilion focus outline for keyboard use. Disabled actions use muted paper and cannot be activated.

### Chips / Presets
- **Style:** Rectangular outlined choices with concise title and helper text.
- **State:** The selected preset uses signal yellow and deep-ink text; unselected choices stay paper-colored with a fine rule.

### Containers
- **Corner Style:** Square; avoid rounding the field sheet into a floating app card.
- **Background:** Bright recording sheet against the cool page ground.
- **Shadow Strategy:** Only the whole workspace gets the structural offset described above.
- **Border:** One-pixel ink outline around the workspace and fine rules between sections.
- **Internal Padding:** 30px on desktop, reduced at tablet and phone breakpoints.

### Inputs / Fields
- **Style:** Native file input, radio controls and range slider are styled as a dashed drop target, preset sheet and high-contrast range.
- **Focus:** Use the vermilion visible outline; preserve native keyboard and screen-reader access.
- **Error / Disabled:** Keep errors in the live status region; disabled actions use a muted paper state and remain clearly unavailable.

### Navigation
- **Style:** Deep-ink bar, compact system sans links, and a thin yellow underline for the current destination. On mobile, retain the method and report links without squeezing the wordmark.

### Signature Component: Observation Sheet

The sheet brings intake, settings and listening together as a sequence of evidence. Its waveform lanes show the actual decoded source and output; they must never be filled with fabricated demonstration traces.

## Do's and Don'ts

### Do:
- **Do** keep signal yellow tied to action or selection.
- **Do** use the observation rail to clarify the next step.
- **Do** keep source and processed audio distinguishable and independently playable.
- **Do** preserve a visible focus outline and the reduced-motion behavior.

### Don't:
- **Don't** claim a measured denoising percentage from the waveform or preset.
- **Don't** label the current filter and level-gate implementation as trained-AI inference.
- **Don't** replace the field sheet with a grid of identical icon cards.
- **Don't** use decorative blur or glow in place of the ruled paper and offset sheet.
