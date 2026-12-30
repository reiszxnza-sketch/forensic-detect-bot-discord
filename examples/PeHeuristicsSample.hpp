#pragma once

// PeHeuristicsSample.hpp
//
// Simplified educational C++20 data-model preview showing the structured
// heuristic signals evaluated during static binary inspection.
//
// Note: This header is an illustrative interface sample only; it does not
// contain the production PE parser, Authenticode verifier, or rule engine.

#include <cstdint>
#include <string>
#include <vector>

namespace puma::sample {

enum class VerdictTier {
    Clean,
    Warning,        // Possible false positive / environmental notice
    Suspicious,     // Single-signal risk requiring moderator review
    ConfirmedCheat  // High-confidence cheat or bypass confirmation
};

struct AuthenticodeSummary {
    bool is_signed = false;
    bool signature_valid = false;
    bool is_catalog_signed = false;
    bool is_leaked_cert = false;
    bool backdated_cert_abuse = false;
    std::string signer_subject;
    std::string cert_sha1;
};

struct PeHeuristicSignals {
    bool valid_pe = false;
    bool is_kernel_driver = false;
    bool embedded_pe = false;
    bool kernel_wsk_rw_combo = false;
    bool kernel_encrypted_payload_driver = false;
    bool process_hollowing_combo = false;
    bool stack_string_injection_combo = false;
    bool svchost_service_dll_exports = false;
    bool streamproof_overlay_cheat_combo = false;
    std::string sha256;
    std::vector<std::string> family_matches;
};

struct BinaryVerdict {
    VerdictTier tier = VerdictTier::Clean;
    std::string summary;
};

} // namespace puma::sample
