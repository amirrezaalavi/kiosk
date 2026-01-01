# Kiosk Web Application

This repository contains a kiosk-style web application designed for a fullscreen Chromium-based browser.

## High-Level Overview

- **Frontend**: React + TypeScript SPA
- **Backend**: Node.js + SQLite (modular monolith)
- **Reverse Proxy / Static Server**: Nginx
- **Media Storage**: Local filesystem (future Ceph)
- **Deployment**: Docker + Docker Compose

## Repository Structure

- `frontend/` – React application
- `backend/` – Node.js backend service
- `infra/` – Nginx, Docker, and infrastructure configuration
- `docs/` – Architectural and project documentation

## Application Concept

The application consists of:
1. A **lockscreen page** with a looping background video.
2. A **main page** with four containers:
   - Main movie picker/player
   - Side advertisement video loop
   - Control bar (time, mute, return, power)
   - Bottom strip advertisement video

For detailed architecture, see `ARCHITECTURE.md`.

