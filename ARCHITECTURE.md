# System Architecture

## Overview

This project is a kiosk-style web application intended to run in fullscreen kiosk mode on Chromium-based browsers.

The system is designed with **future scalability and evolvability** in mind, while remaining simple for initial deployment.

## Core Components

### Frontend
- React + TypeScript single-page application
- Two routes:
  - `/` – Lockscreen
  - `/main` – Main application
- Aspect ratio constrained to 16:10 with letterboxing

### Backend
- Node.js application
- Modular monolith architecture
- Modules:
  - Media (movies, ads, thumbnails)
  - Layout (UI configuration)
  - Control (health, version)

### Infrastructure
- Nginx:
  - Serves frontend static assets
  - Proxies `/api` to backend
  - Serves media files directly
- Docker & Docker Compose for deployment

## Design Principles

- Stateless backend APIs
- REST-only communication
- No server-side sessions
- Media served by Nginx, not Node.js
- Storage abstraction (filesystem now, Ceph later)

