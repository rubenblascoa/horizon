type RiskLevel = 'VERY_LOW' | 'LOW' | 'MODERATE' | 'HIGH' | 'VERY_HIGH';

export function formatScore(score: number, decimals: number = 1): string {
  return score.toFixed(decimals);
}

export function formatDuration(minutes: number): string {
  if (minutes < 0) return '0m';
  const hours = Math.floor(minutes / 60);
  const mins = Math.floor(minutes % 60);
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

export function formatRiskLevel(risk: RiskLevel): { label: string; color: string } {
  switch (risk) {
    case 'VERY_LOW': return { label: 'Very Low Risk', color: 'hsl(var(--success))' };
    case 'LOW': return { label: 'Low Risk', color: 'hsl(var(--success-muted))' };
    case 'MODERATE': return { label: 'Moderate Risk', color: 'hsl(var(--warning))' };
    case 'HIGH': return { label: 'High Risk', color: 'hsl(var(--danger))' };
    case 'VERY_HIGH': return { label: 'Severe Risk', color: 'hsl(var(--danger-dark))' };
    default: return { label: 'Unknown', color: 'hsl(var(--muted))' };
  }
}

export function formatEnergyLevel(level: number): { label: string; color: string; emoji: string } {
  if (level >= 80) return { label: 'Peak', color: 'hsl(var(--energy-high))', emoji: '⚡' };
  if (level >= 60) return { label: 'Good', color: 'hsl(var(--energy-high-muted))', emoji: '🔋' };
  if (level >= 40) return { label: 'Moderate', color: 'hsl(var(--energy-medium))', emoji: '🔋' };
  if (level >= 20) return { label: 'Low', color: 'hsl(var(--energy-low))', emoji: '🪫' };
  return { label: 'Depleted', color: 'hsl(var(--danger))', emoji: '🔥' };
}

export function pluralize(count: number, singular: string, plural?: string): string {
  if (count === 1) return singular;
  return plural ?? `${singular}s`;
}
