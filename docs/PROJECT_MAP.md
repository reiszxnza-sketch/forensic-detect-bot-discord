# Project Structure Map

This document outlines the internal layout of the experimental `PUMA.AC` forensic scanner and Discord bot prototype without exposing proprietary source files or credentials.

## High-Level Component Map

```text
forensic-scanner-suite/
├── scanner/                        # Native Windows C++20 / OpenGL3 / Dear ImGui client
│   ├── src/
│   │   ├── main.cpp                # CLI, --selftest harness, and multi-stage scan orchestrator
│   │   ├── core/
│   │   │   ├── fp_filter.hpp       # Tiered keyword classifier + vendor/JIT/overlay allowlists
│   │   │   ├── hwid.hpp/.cpp       # Hardware & OS environment fingerprint
│   │   │   ├── tamper_checks.*     # Anti-debug, ntdll hook check, clock skew, forensic services
│   │   │   ├── coverage.*          # Per-collector execution coverage & Win32 error tracker
│   │   │   └── thread_pool.*       # Bounded parallel collector runner with timeouts
│   │   ├── analysis/
│   │   │   ├── authenticode.*      # WinVerifyTrust + CatRoot2 SHA-256/SHA-1 + leaked/backdated cert checks
│   │   │   └── pe_inspector.*      # PE32/PE32+, embedded PE, stack-strings, exports, VersionInfo, WSK combos
│   │   ├── collectors/
│   │   │   ├── memory_scan.*       # JIT-safe process memory & Aho-Corasick signature scanner
│   │   │   ├── prefetch.*          # Win10/11 MAM + SCCA .pf parser, 8 timestamps, volume mapper
│   │   │   ├── eventlogs.*         # 7-channel structured XML Event Viewer analyzer
│   │   │   ├── drivers.*           # Loaded & registered kernel driver PE/cert auditor
│   │   │   ├── dll_hijack_scan.*   # Live signed-host DLL sideloading + ServiceDll registry audit
│   │   │   ├── registry.*          # BAM/DAM, ShimCache, UserAssist (ROT-13), MuiCache, Run, IFEO
│   │   │   ├── usn_journal.*       # NTFS USN Journal execution & mass .pf deletion checks
│   │   │   ├── window_scan.*       # Streamproof / WDA_EXCLUDEFROMCAPTURE overlay inspection
│   │   │   ├── defender_logs.*     # MpDetection-*.log real threat parser
│   │   │   ├── tasks_and_tools.*   # UTF-16LE Scheduled Task XML & RE/debug tool review
│   │   │   └── network_scan.*      # Active IPv4 TCP endpoint inventory
│   │   ├── net/
│   │   │   ├── rule_loader.*       # Dynamic rule deserialization + Aho-Corasick automaton
│   │   │   └── session_client.*    # WinHTTP PIN claim + batched telemetry uploader
│   │   └── ui/
│   │       └── puma_gui.*          # Compact 540x300 frameless ImGui/OpenGL3 4-stage UI
├── cloudflare_worker/              # Serverless Discord Interactions & session API
│   └── src/worker.js               # Slash commands, KV session state, 4-tier embed builder
├── server/                         # Optional local C++20 HTTP/JSON session server
└── discord_bot/                    # Optional standalone Python/C++ Discord bot adapters
```

## Execution Pipeline

1. **Session Claim:** Moderator creates a single-use PIN via Discord; the client claims the PIN over HTTPS and binds session telemetry to the device HWID.
2. **Stage 1 — Processes:** Anti-tamper verification + JIT-safe live process memory scanning.
3. **Stage 2 — Heuristics:** Parallel execution of Prefetch (`.pf`), Event Viewer (7 channels), Kernel Drivers, DLL Hijack / `ServiceDll`, Registry, USN Journal, Window Overlays, Defender Logs, and Scheduled Tasks.
4. **Stage 3 — Detections:** Deep PE32/PE32+ inspection + Authenticode/Catalog verification on prioritized user drop directories, Prefetch-resolved binaries, and Event Viewer-discovered drivers.
5. **Stage 4 — Upload:** Batched JSON upload, cross-module correlation, and real-time Discord `Resultado` embed update.
