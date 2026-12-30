<h1 align="center">Forensic Detect Bot — Discord (Experimental)</h1>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=21&duration=3500&pause=1000&color=6F89D8&center=true&vCenter=true&width=760&lines=Forensic+Detect+Bot+%7C+Full+Vibecoding+Experiment;C%2B%2B20+Windows+Agent+%26+Cloudflare+Worker+Discord+Bot;Prefetch+%E2%86%92+Event+Viewer+%E2%86%92+Drivers+%E2%86%92+Discord+Embed" alt="Animated title: Forensic Detect Bot Discord Experimental" /></p>

**Experimental Windows forensic scanner and Discord slash-command bot built full vibecoding for defensive integrity auditing.**

## Overview

This repository documents an experimental defensive forensic scanner and Discord bot architecture (`PUMA.AC`) built through full vibecoding. The system pairs a lightweight, read-only native Windows C++20/ImGui client with a serverless Cloudflare Worker Discord bot to run single-use PIN sessions and publish structured integrity verdicts back to Discord.

> **Public portfolio scope:** This repository contains project documentation, architecture maps, visual previews, and simplified educational code samples. It does **not** contain the complete scanner source code, private signature databases, credentials, Discord tokens, or compiled `.exe` binaries.

## Files in this public repository

| File | Purpose |
| --- | --- |
| `README.md` | Project overview, screenshots, architecture, and scope |
| `docs/PROJECT_MAP.md` | High-level map of the C++20 scanner, Cloudflare Worker, and bot modules |
| `docs/DETECTION_MATRIX.md` | Summary of forensic collectors, heuristic families, and 4-tier zero-FP logic |
| `examples/VerdictClassifierSample.js` | Simplified educational 4-tier Discord result formatter; not the production worker |
| `examples/PeHeuristicsSample.hpp` | Simplified educational C++20 forensic metadata header; not the production engine |
| `examples/README.md` | Explains the included samples and their limitations |
| `assets/gui_preview.png` | Real screenshot of the compact 540x300 ImGui/OpenGL3 client interface |
| `assets/discord_result_preview.png` | Visual preview of the color-coded Discord `Resultado` embed |

## Visual Previews

### Compact Native ImGui Client (540x300, OpenGL3)

<p align="center">
  <img src="assets/gui_preview.png" alt="PUMA.AC Compact ImGui Client Preview" width="540" />
</p>

### Discord Structured Result Embed

<p align="center">
  <img src="assets/discord_result_preview.png" alt="Discord Forensic Result Embed Preview" width="460" />
</p>

## System Architecture

The full experimental prototype is split into three decoupled components:

1. **Native Windows Forensic Client (`C++20 / MSVC / Win32 / Dear ImGui + OpenGL3`)** — Read-only telemetry collector with single-use PIN binding, HWID fingerprinting, multi-threaded forensic modules, and a compact 4-stage animated UI (`Processes` → `Heuristics` → `Detections` → `Upload`).
2. **Serverless Session & Bot Backend (`Cloudflare Workers + KV`)** — Handles Discord slash-command interactions (`/pin`, `/resultado`), issues single-use PINs, ingests streamed JSON telemetry batches, runs cross-module correlations, and updates Discord embeds in real time.
3. **Zero-FP 4-Tier Classification Pipeline** — Separates confirmed detections from ambiguous signals and environmental notices so moderators can distinguish real threats from benign OS tweaks:
   - `🔴` **Confirmed Cheat / Generic Bypass** — Verified hashes, leaked/backdated code-signing certificates, kernel WSK+R/W drivers, process hollowing, or confirmed family markers.
   - `🟠` **Cheat Risk / Investigate** — Single-signal unsigned anomalies, unbacked threads in non-JIT processes, CodeIntegrity blocks, or reverse-engineering tools.
   - `🟡` **Possible False Positive / Environment Notice** — Optional Windows services disabled (e.g., `DiagTrack`, `SysMain`), historical Defender logs, or non-Admin coverage gaps.
   - `🟢` **Verified Clean** — Validated Microsoft catalog-signed binaries, allowlisted vendors, and clean collector passes.

**Tools and languages:** C++20, CMake/Ninja, Win32 CryptoAPI/WinTrust, Dear ImGui + OpenGL3, JavaScript (Cloudflare Workers), and Discord Interactions API.

## What the Forensic Engine Inspects

- **PE32/PE32+ & Embedded Binaries:** Entropy analysis, export tables (`ServiceMain` / `SvchostPushServiceGlobals`), `.rsrc` `VS_VERSION_INFO` integrity, embedded PE header discovery, and x64 stack-string API reconstruction.
- **Authenticode & Windows Security Catalogs:** Full `WinVerifyTrust` + SHA-256/SHA-1 CatRoot2 catalog validation, leaf X.509 SHA-1/serial extraction, and generic detection of expired/backdated cross-signed kernel certificates.
- **Kernel Drivers & Services:** Loaded driver enumeration (`EnumDeviceDrivers`), `CurrentControlSet\Services` driver audit, WSK + cross-process memory R/W import combos, and suspicious pool-tag scanning.
- **Prefetch (`.pf`) SCCA Forensics:** Win10/11 MAM decompression, 8-timestamp history, volume-to-DOS path resolution, Read-Only tamper detection, and recently deleted-after-run binary tracking.
- **Event Viewer (7 Channels):** Structured XML parsing across `Security`, `System`, `CodeIntegrity`, `Windows Defender`, `PowerShell`, `Application`, and `Sysmon`.
- **Memory, DLL Hijack, Registry & USN Journal:** JIT-safe process memory scanning, signed-host DLL sideloading (`svchost.exe`, `nvcontainer.exe`), BAM/DAM/ShimCache/UserAssist/MuiCache, and NTFS USN mass-deletion checks.

## What this project demonstrates

- Building an end-to-end native Windows forensic pipeline + serverless Discord bot via iterative AI-assisted engineering (full vibecoding).
- Eliminating real-world Windows false positives (e.g., SHA-256/SHA-1 Security Catalog validation for OS binaries and separating optional FPS-tweaked services from forensic tampering).
- Designing clean, moderator-friendly Discord embeds that clearly separate confirmed findings, risks, and possible false positives.
- Combining static binary inspection with OS-level forensic artifacts (`Prefetch`, `Event Viewer`, `Registry`, `Authenticode`) into a unified verdict.

## Review scope

This public repository documents the architecture, detection capabilities, and sample interfaces of an experimental prototype. It is shared for educational and portfolio demonstration purposes only.

## Repository limitation

This public repository contains only selected base files, documentation, visual previews, and simplified educational samples. It does **not** include the complete C++20 scanner source code, production Cloudflare Worker, private rule sets, credentials, or compiled executables.
