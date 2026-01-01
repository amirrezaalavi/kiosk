# Architecture Decisions

This document records important architectural decisions and their rationale.

---

## ADR-001: Modular Monolith Backend

**Decision**  
Use a single Node.js backend with clearly separated modules instead of immediate microservices.

**Rationale**
- Simplifies deployment
- Reduces operational complexity
- Still allows future service extraction

---

## ADR-002: Nginx Serves Media Files

**Decision**  
All videos and thumbnails are served by Nginx, not the Node.js backend.

**Rationale**
- Better performance
- Native HTTP range support
- Storage backend abstraction

---

## ADR-003: SQLite for Initial Persistence

**Decision**  
Use SQLite for metadata and configuration storage.

**Rationale**
- Simple deployment
- Sufficient for small to medium scale
- Easy migration path later

---

## ADR-004: Aspect Ratio Enforcement on Frontend

**Decision**  
Frontend enforces a fixed 16:10 aspect ratio with letterboxing.

**Rationale**
- Predictable kiosk UI
- Avoids responsive complexity
- Matches hardware constraints

