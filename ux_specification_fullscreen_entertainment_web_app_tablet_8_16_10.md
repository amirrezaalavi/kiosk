# Canonical UX Specification

## 1. Purpose and Scope

This document defines the **complete UI/UX specification** for a fullscreen entertainment web application running on an **8-inch, 16:10 tablet**, mounted horizontally in a **public transit environment (e.g., bus)**.

The goal is to provide **passive entertainment** with optional touch interaction over an average session of **~15 minutes**, while integrating **mandatory advertising** in a way that preserves perceived quality and comfort.

This specification is intentionally **backend-safe** and does **not conflict** with the existing architecture:
- React + TypeScript frontend
- REST APIs for movies, ads, and layout
- Video-based media delivery via Nginx
- Slot-based ad scheduling

---

## 2. Design Principles

### 2.1 Contextual Constraints

- Small physical screen (8")
- Close viewing distance
- Device motion and vibration
- Glare and changing light conditions
- Touch interaction with reduced precision

### 2.2 UX Priorities (Descending)

1. Movie viewing comfort
2. Visual calm and immersion
3. Ad visibility without intrusion
4. Optional, forgiving interaction
5. Brand/premium perception

### 2.3 Non-Negotiables

- The movie is the **primary visual focus** at all times
- UI must never feel ad-first
- Controls must not permanently occupy screen space
- No stretching or cropping of video content

---

## 3. Overall Layout Structure

The application operates inside a **16:10 constrained canvas**, centered fullscreen with letterboxing if needed.

### 3.1 Vertical Layout

The screen is vertically divided into three regions:

```
┌───────────────────────────────────┐
│ Main Video Stage      ~75–78%      │
├───────────────────────────────────┤
│ Advertisement Region ~22–25%      │
└───────────────────────────────────┘
```

Rationale:
- The upper portion aligns with natural eye resting position
- Ads below the movie feel supplemental, not dominant
- Touch interaction is ergonomically easier in the lower half

---

## 4. Main Video Stage

### 4.1 Aspect Ratio Strategy

- Target video aspect ratio: **16:9**
- Scaling mode: `contain`
- Letterboxing: allowed

The container itself may approach **~16:8 (2:1)** due to layout, but the video **must never be distorted or cropped**.

### 4.2 Ambient Framing

When container and video aspect ratios differ, the surplus space above and below the video is filled using an **ambient frame**.

Preferred techniques:
- Blurred continuation of the same video
- Darkened, desaturated version of the video
- Subtle gradient derived from video colors

Visual tone:
- Dark
- Low contrast
- Calm
- Non-distracting

This approach avoids hard black bars and creates a premium, immersive feel suitable for close-range viewing.

---

## 5. Advertisement Strategy (Option A – Cinema-First)

### 5.1 Placement

Ads are placed **below the movie**, never above it.

```
┌───────────────────────────────────┐
│           MAIN VIDEO              │
├───────────────┬───────────────────┤
│      AD       │       AD          │
└───────────────┴───────────────────┘
```

- Initial number of ad slots: **2**
- Ads are always visible but visually subordinate

### 5.2 Rationale

- Preserves movie dominance
- Reduces ad fatigue
- Aligns with passive consumption patterns
- Improves long-term ad tolerance

Backend note:
- Existing ad slots may be reused
- No immediate backend changes required

---

## 6. Strip Ads as Video (Not Text)

### 6.1 Content Type

Strip ads are **video-first**, not text tickers.

Characteristics:
- Looping video
- Ambient motion
- No rapid cuts or flashing
- Muted by default

### 6.2 Aspect Ratio

Recommended range:
- **3:1 to 6:1**

This ensures:
- Readability
- Comfort
- Visual harmony with the main video

Backend compatibility:
- Fully supported by existing video-based ad delivery

---

## 7. Interaction Model

### 7.1 Philosophy

Interaction is **optional**, not required.

Most users will:
- Watch without touching
- Expect immediate feedback if they do interact

### 7.2 Gesture Model

- Single tap on video: show overlay controls
- Double tap: play / pause
- Long press (1.5–2s): lock screen

### 7.3 Overlay Controls

Controls appear **only on interaction** and auto-hide after a short delay.

Typical controls:
- Play / Pause
- Mute
- Lock
- Exit / Return

Minimum touch target size:
- **48 × 48 px**

Persistent control bars are explicitly avoided.

---

## 8. Control Semantics

### 8.1 Lock

- Primary exit mechanism
- Triggered via long press
- Visual countdown recommended
- Must be difficult to trigger accidentally

### 8.2 Mute

- Discoverable
- Icon-based
- May live inside the video overlay

### 8.3 Navigation

- Minimal
- Contextual
- Only visible when needed

---

## 9. Lockscreen Design

### 9.1 Purpose

The lockscreen:
- Sets emotional tone
- Signals quality
- Invites interaction

### 9.2 Background

Recommended:
- Subtle animated background (video, not GIF)
- Abstract, non-narrative motion
- Optional integrated brand/logo presence (very subtle)

Avoid:
- Static imagery
- Fast motion
- Text-heavy visuals

### 9.3 Bottom Fade

A vertical gradient fade is applied to the lower **20–30%** of the screen:

- Top: transparent
- Bottom: dark (60–80% opacity)

Purpose:
- Ensure Start button legibility
- Create a visual interaction zone

### 9.4 Start Button

- Positioned bottom-center or slightly right-of-center
- Large touch target
- Icon + text (e.g., ▶ Start)
- High contrast

Only one primary action is presented.

---

## 10. Lockscreen → Main Transition

### 10.1 Animation

- Fade + subtle scale
- Duration: 300–500ms
- Optional audio crossfade

### 10.2 Rationale

- Reduces cognitive shock
- Increases perceived quality
- Creates continuity between states

Hard cuts and flashy transitions are explicitly discouraged.

---

## 11. Iconography & Visual Language

### 11.1 Icon Style

- Filled or semi-filled icons
- Rounded shapes
- Medium-to-bold stroke weight
- High contrast

Avoid:
- Thin outlines
- Highly detailed glyphs
- Mixed icon styles

### 11.2 Usage Rules

- Lockscreen: icon + text
- In-player: icon-only acceptable
- Icons appear contextually, not permanently

Consistency across all screens is mandatory.

---

## 12. Backend Compatibility Guarantee

This UX specification:

- Does not require backend API changes
- Respects existing media delivery paths
- Uses current ad slot and scheduling model
- Allows future extension without breaking contracts

---

## 13. Guiding Principle

> If the user forgets they are interacting with a system and simply watches comfortably, the design is successful.

This document defines the baseline for all frontend implementation and future refinement.

