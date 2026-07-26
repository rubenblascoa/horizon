export function pearson(x: number[], y: number[]): number {
  if (x.length !== y.length || x.length === 0) return 0;
  const mx = x.reduce((a,b)=>a+b,0) / x.length;
  const my = y.reduce((a,b)=>a+b,0) / y.length;
  let num = 0, den1 = 0, den2 = 0;
  for (let i = 0; i < x.length; i++) {
    const dx = x[i] - mx;
    const dy = y[i] - my;
    num += dx * dy;
    den1 += dx * dx;
    den2 += dy * dy;
  }
  if (den1 === 0 || den2 === 0) return 0;
  return num / Math.sqrt(den1 * den2);
}

export function spearman(x: number[], y: number[]): number {
  if (x.length !== y.length || x.length === 0) return 0;
  
  const getRanks = (arr: number[]) => {
    const sorted = [...arr].map((val, i) => ({ val, i })).sort((a, b) => a.val - b.val);
    const ranks = new Array(arr.length);
    for (let i = 0; i < sorted.length; i++) {
      ranks[sorted[i].i] = i + 1;
    }
    return ranks;
  };

  const rx = getRanks(x);
  const ry = getRanks(y);
  
  let dSqSum = 0;
  const n = x.length;
  for (let i = 0; i < n; i++) {
    const d = rx[i] - ry[i];
    dSqSum += d * d;
  }
  
  return 1 - (6 * dSqSum) / (n * (n * n - 1));
}

export function correlationMatrix(data: Record<string, number[]>): Record<string, Record<string, number>> {
  const keys = Object.keys(data);
  const matrix: Record<string, Record<string, number>> = {};
  
  for (const k1 of keys) {
    matrix[k1] = {};
    for (const k2 of keys) {
      if (k1 === k2) {
        matrix[k1][k2] = 1;
      } else {
        matrix[k1][k2] = pearson(data[k1], data[k2]);
      }
    }
  }
  return matrix;
}

export function findTopCorrelations(
  data: Record<string, number[]>, 
  metric: string, 
  top: number = 3
): Array<{metric: string; correlation: number}> {
  const targetData = data[metric];
  if (!targetData) return [];
  
  const correlations: Array<{metric: string; correlation: number}> = [];
  
  for (const key of Object.keys(data)) {
    if (key === metric) continue;
    correlations.push({
      metric: key,
      correlation: pearson(targetData, data[key])
    });
  }
  
  return correlations
    .sort((a, b) => Math.abs(b.correlation) - Math.abs(a.correlation))
    .slice(0, top);
}
