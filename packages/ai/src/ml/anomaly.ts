export interface AnomalyPoint {
  index: number;
  value: number;
  expected: number;
  zScore: number;
  severity: 'low' | 'medium' | 'high';
}

function meanAndStd(values: number[]): { mean: number; std: number } {
  if (values.length === 0) return { mean: 0, std: 0 };
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance = values.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / (values.length - 1 || 1);
  return { mean, std: Math.sqrt(variance) };
}

export function zScoreAnomalies(values: number[], threshold: number = 2.0): AnomalyPoint[] {
  const { mean, std } = meanAndStd(values);
  if (std === 0) return [];

  const anomalies: AnomalyPoint[] = [];
  for (let i = 0; i < values.length; i++) {
    const val = values[i];
    const z = (val - mean) / std;
    const absZ = Math.abs(z);
    
    if (absZ > threshold) {
      let severity: 'low' | 'medium' | 'high' = 'low';
      if (absZ > 3) severity = 'high';
      else if (absZ > 2.5) severity = 'medium';

      anomalies.push({
        index: i,
        value: val,
        expected: mean,
        zScore: z,
        severity
      });
    }
  }
  return anomalies;
}

export function iqrAnomalies(values: number[], multiplier: number = 1.5): AnomalyPoint[] {
  if (values.length < 4) return [];
  const sorted = [...values].sort((a, b) => a - b);
  const q1 = sorted[Math.floor(sorted.length * 0.25)];
  const q3 = sorted[Math.floor(sorted.length * 0.75)];
  const iqr = q3 - q1;
  
  const lowerBound = q1 - multiplier * iqr;
  const upperBound = q3 + multiplier * iqr;
  
  const { mean, std } = meanAndStd(values);
  
  const anomalies: AnomalyPoint[] = [];
  for (let i = 0; i < values.length; i++) {
    const val = values[i];
    if (val < lowerBound || val > upperBound) {
      const z = std > 0 ? (val - mean) / std : 0;
      anomalies.push({
        index: i,
        value: val,
        expected: mean,
        zScore: z,
        severity: Math.abs(z) > 3 ? 'high' : 'medium'
      });
    }
  }
  return anomalies;
}

export function macdAnomalies(values: number[]): AnomalyPoint[] {
  if (values.length < 26) return [];
  
  const ema12 = (arr: number[]) => {
    let res = [arr[0]];
    for(let i = 1; i<arr.length; i++) res.push(arr[i] * (2/13) + res[i-1] * (1 - (2/13)));
    return res;
  };
  const ema26 = (arr: number[]) => {
    let res = [arr[0]];
    for(let i = 1; i<arr.length; i++) res.push(arr[i] * (2/27) + res[i-1] * (1 - (2/27)));
    return res;
  };
  
  const e12 = ema12(values);
  const e26 = ema26(values);
  const macd = e12.map((val, i) => val - e26[i]);
  
  const anomalies = zScoreAnomalies(macd, 2.0);
  return anomalies.map(a => ({
    ...a,
    value: values[a.index], 
    expected: values[a.index] - a.value 
  }));
}
