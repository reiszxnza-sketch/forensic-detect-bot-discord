# Forensic Detection Matrix & Zero-FP Model

This document summarizes what the experimental scanner detects and how it separates confirmed threats from potential false positives.

## 1. Four-Tier Verdict Classification

| Tier | Badge | Meaning | Examples |
| --- | --- | --- | --- |
| `confirmed_cheat` | 🔴 | High-confidence confirmed detection or bypass | Known SHA-256 hash, leaked/backdated cross-signed kernel certificate, WSK + cross-process R/W driver, native NTDLL process hollowing, unsigned `svchost` `ServiceDll`, cleared `Security`/`System` event logs |
| `suspicious` | 🟠 | Single-signal anomaly or risk requiring moderator review | Unsigned binary with remote-injection imports, unbacked thread in non-JIT process, CodeIntegrity unsigned driver block, kernel driver loaded from `%TEMP%`, RE/debug tools (`x64dbg`, `ProcessHacker`) |
| `warning` | 🟡 | Possible false positive or environmental notice | Optional Windows services disabled (`DiagTrack`, `SysMain`), historical Defender real-time toggle, non-Admin scan coverage limitation |
| `clean` | 🟢 | Verified clean | Valid embedded or Windows Security Catalog (`SHA-256`/`SHA-1`) signature, allowlisted vendors, zero anomalous indicators |

## 2. Collector & Heuristic Coverage

| Module | Primary Artifacts Inspected | Key Anti-FP Safeguards |
| --- | --- | --- |
| **Authenticode & Certs** | Embedded PKCS#7, `WinVerifyTrust`, `CatRoot2` (`SHA-256` & `SHA-1`), leaf SHA-1/Serial, RFC3161 countersign timestamps | Full `wci.hCatAdmin` catalog verification eliminates false positives on Microsoft catalog-signed OS `.sys`/`.dll`/`.exe` files |
| **PE Inspector** | PE32/PE32+, embedded PE headers, Export Table, `.rsrc` `VS_VERSION_INFO`, section entropy, x64 stack-string API reconstruction | Ignores legitimate MSVC compiler sections (`.fptable`), requires multi-signal corroboration for user-mode API combos |
| **Kernel Drivers** | `EnumDeviceDrivers` + `CurrentControlSet\Services` (`Type=1/2`), WSK + `MmCopyVirtualMemory` combos, high-entropy `.data` payloads, pool tags | Catalog + vendor signer verification; skips benign signed OS/GPU/anti-cheat drivers |
| **DLL Hijack / ServiceDll** | Loaded DLLs in signed hosts (`svchost.exe`, `nvcontainer.exe`, peripheral apps) + `Services\*\Parameters\ServiceDll` | Verifies both embedded Authenticode and Windows Security Catalogs before flagging |
| **Prefetch (`.pf`)** | Win10/11 MAM decompression, SCCA v23-v31 headers, all 8 run timestamps, Filename Strings, `EnablePrefetcher` registry, Read-Only attributes | Maps `\VOLUME{...}` to DOS paths; filters standard Windows/vendor binaries before PE inspection |
| **Event Viewer (7 Channels)** | `Security` (1102/4616), `System` (104/7045/7040), `CodeIntegrity` (3001-3077), `Windows Defender` (1116-5010), `PowerShell` (4104), `Application` (3079), `Sysmon` (6) | Structured XML `<Data Name="...">` extraction; cross-feeds discovered non-MS driver paths to PE/cert audit |
| **Memory & Overlays** | Private executable memory, unbacked thread start addresses, `WDA_EXCLUDEFROMCAPTURE` / DWM cloaked windows | Allowlists JIT/CEF/JVM/FiveM runtimes and legitimate browser/DRM/password-manager windows |
| **Anti-Tamper** | Debugger presence, `ntdll.dll` inline hook checks, server-vs-local clock skew, core forensic service uptime | Separates core forensic services (`EventLog`, `PcaSvc`, `DPS`) from optional FPS-tweaked services (`DiagTrack`, `SysMain`) |
