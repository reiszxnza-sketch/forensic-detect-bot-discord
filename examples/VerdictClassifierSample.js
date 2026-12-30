/**
 * VerdictClassifierSample.js
 *
 * Simplified educational sample demonstrating how telemetry events are mapped
 * into the 4-tier color-coded Discord "Resultado" feed (🔴 / 🟠 / 🟡 / 🟢).
 *
 * Note: This is a standalone demonstration snippet, not the production
 * Cloudflare Worker or Discord bot implementation.
 */

function baseName(filePath) {
  const s = String(filePath || '').trim();
  if (!s) return '';
  const parts = s.split(/[\\/]/);
  return parts[parts.length - 1] || s;
}

function formatResultLine(dot, label, target, detail = '') {
  const tgt = target ? ` \`${target}\`` : '';
  const det = detail ? ` — ${detail}` : '';
  return `${dot} **${label}**${tgt}${det}`;
}

export function classifySampleEvents(events = []) {
  const feed = [];

  for (const ev of events) {
    const p = ev.payload || {};
    const tier = p.tier || 'warning';
    const target = baseName(p.path || p.name || p.process || 'unknown');

    if (tier === 'confirmed_cheat') {
      const label = p.leaked_cert_match
        ? 'Generic Bypass Method [Leaked Cert]'
        : 'Arquivo de Cheat Encontrado';
      feed.push({ prio: 1, line: formatResultLine('🔴', label, target, p.reason || '') });
    } else if (tier === 'suspicious') {
      feed.push({ prio: 2, line: formatResultLine('🟠', 'Risco de Cheat', target, p.reason || '') });
    } else if (tier === 'warning') {
      feed.push({ prio: 3, line: formatResultLine('🟡', 'Possível Falso Positivo', target, p.reason || '') });
    }
  }

  feed.sort((a, b) => a.prio - b.prio);
  return feed.map(item => item.line);
}
