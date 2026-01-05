# Canonical Backend Specification

## 1. Purpose and Scope

This document defines the **backend responsibilities, API contracts, and behavioral guarantees** required to support the Canonical UX Specification for the fullscreen tablet entertainment application.

It is intentionally **frontend-aligned**, **stateless**, and **future-proof**, while remaining compatible with the current implementation:

- Node.js backend (modular monolith)
- SQLite for metadata and scheduling
- Nginx for static media delivery
- Local filesystem storage (future Ceph-compatible)

This specification does **not** introduce new APIs unless explicitly stated and does **not** require frontend-breaking changes.

---

## 2. Backend Design Principles

### 2.1 Core Principles

- Backend is **not responsible for layout rendering**
- Backend is **not responsible for UI state**
- Backend provides **media metadata, schedules, and URLs only**

### 2.2 Guarantees to the Frontend

The backend must guarantee:

- Stable, versioned REST APIs (`/api/v1/...`)
- Predictable response shapes
- URL-based media access (never raw binary streaming)
- Stateless request handling
- Time-based ad scheduling consistency

---

## 3. Media (Movies) Domain

### 3.1 Responsibility

The media domain provides:

- Discoverable movie metadata
- Stable URLs for movie playback
- Thumbnail references

It does **not**:
- Control playback
- Enforce aspect ratios
- Decide UI presentation

### 3.2 API Contract

#### `GET /api/v1/movies`

Returns a list of available movies.

Frontend expectations:
- Each movie is treated as **16:9 content**
- Backend must not assume container size

Required fields per movie:

- `id`
- `title`
- `thumbnailUrl`
- `streamUrl`
- `durationSeconds` (optional)

#### `GET /api/v1/movies/:id/stream`

Behavior:
- Resolves movie ID to a stable, public URL
- Issues an HTTP redirect to Nginx-served media

Guarantees:
- No backend streaming
- URL stability across storage backend changes

---

## 4. Advertisement Domain

### 4.1 Concept of Slots

All ads are delivered via **logical slots**.

A slot represents a *context*, not a position.

Examples:
- `strip`
- `side`

The frontend decides *where* and *how* a slot is rendered.

---

### 4.2 API Contract

#### `GET /api/v1/ads/current?slot={slotName}`

Returns the **current playlist** for the requested slot.

Required response fields:

- `slot`
- `rotationExpiresAt`
- `ads[]`
  - `id`
  - `videoUrl`
  - `durationSeconds` (optional)

Frontend assumptions:
- Ads are video-based
- Ads may loop
- Ads are muted by default

---

### 4.3 Scheduling Semantics

Backend scheduling logic:

- Uses current local time
- Selects active schedule by:
  - Slot match
  - Time window
  - Highest priority

Rotation semantics:
- `rotationExpiresAt` defines when frontend must refresh
- Backend does not push updates

---

### 4.4 Alignment with UX Spec

- Ads are **ambient**, not interruptive
- Backend must not assume ads are text-based
- Long-form strip videos are supported without change

Future extensibility:
- Additional slots (e.g., `side-left`, `side-right`) can be added without API changes

---

## 5. Layout & Configuration Domain

### 5.1 Responsibility

The layout domain provides **optional declarative configuration**.

It does **not**:
- Enforce layout geometry
- Control responsive behavior

### 5.2 API Contract

#### `GET /api/v1/layout`

Returns a versioned configuration object.

Frontend usage:
- May consume or ignore
- Used primarily for:
  - Lockscreen background URL
  - Brand assets

Backend guarantees:
- Safe defaults if no DB config exists
- Backward-compatible evolution

---

## 6. Lockscreen Media Support

### 6.1 Background Media

Backend may provide:

- Video URLs for lockscreen background
- Static image URLs as fallback

Requirements:
- Media must be loop-safe
- Media must be non-narrative

Frontend controls:
- Playback
- Muting
- Transitions

Backend must not embed UI semantics.

---

## 7. Audio Policy

Backend assumptions:

- All media may contain audio
- Backend does not enforce audio state

Frontend responsibilities:
- Default muted playback
- Global mute propagation

Backend does not store or track mute state.

---

## 8. Error Handling & Stability

### 8.1 Error Format

All errors use a consistent envelope:

```
{
  "error": {
    "code": "STRING",
    "message": "Human-readable",
    "details": {}
  }
}
```

Frontend expectations:
- Errors are recoverable
- Missing ads or layout config is non-fatal

---

## 9. Storage Abstraction

### 9.1 Media Addressing

Backend stores:
- Abstract `storage_key`

Backend returns:
- Public URLs

Nginx responsibility:
- Serve media files
- Support range requests

Frontend must never infer filesystem paths.

---

## 10. Performance Expectations

Backend must:

- Respond quickly to metadata requests
- Avoid heavy computation per request
- Avoid memory-heavy streaming

Frontend will:
- Cache responses
- Refresh ads only on expiry

---

## 11. Compatibility & Evolution Guarantees

This backend specification guarantees:

- Compatibility with the Canonical UX Specification
- No forced layout assumptions
- Safe evolution toward:
  - Multiple ad slots
  - New media formats
  - Distributed storage (Ceph)

---

## 12. Guiding Backend Principle

> The backend describes **what content is available and when**.
> The frontend decides **how it is experienced**.

Any backend change that violates this separation must be considered a breaking architectural decision.

