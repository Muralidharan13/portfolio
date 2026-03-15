---
description: how to develop and build the portfolio application
---

This workflow outlines the standard procedures for development, testing, and building the Next.js portfolio.

### 1. Development Environment
// turbo
To start the local development server with hot-reloading:
```powershell
npm.cmd run dev
```
The application will be available at `http://localhost:3000`.

### 2. Code Quality
// turbo
To run ESLint and check for code standard violations:
```powershell
npm.cmd run lint
```

### 3. Production Build
// turbo
To create an optimized production build:
```powershell
npm.cmd run build
```

### 4. Production Preview
// turbo
To start the production server and preview the build locally:
```powershell
npm.cmd run start
```
