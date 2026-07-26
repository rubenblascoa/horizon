export function rollingMean(values: number[], window: number): number[] {
  if (values.length === 0 || window <= 0) return [];
  const result: number[] = [];
  for (let i = 0; i < values.length; i++) {
    const start = Math.max(0, i - window + 1);
    const slice = values.slice(start, i + 1);
    const sum = slice.reduce((a, b) => a + b, 0);
    result.push(sum / slice.length);
  }
  return result;
}

export function exponentialSmoothing(values: number[], alpha: number): number[] {
  if (values.length === 0) return [];
  const result = [values[0]];
  for (let i = 1; i < values.length; i++) {
    result.push(alpha * values[i] + (1 - alpha) * result[i - 1]);
  }
  return result;
}

export function trendSlope(values: number[]): number {
  const n = values.length;
  if (n < 2) return 0;
  
  let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
  for (let i = 0; i < n; i++) {
    sumX += i;
    sumY += values[i];
    sumXY += i * values[i];
    sumX2 += i * i;
  }
  
  const denominator = (n * sumX2 - sumX * sumX);
  if (denominator === 0) return 0;
  return (n * sumXY - sumX * sumY) / denominator;
}

export function detectChangePoints(values: number[], threshold: number = 2.0): number[] {
  const changePoints: number[] = [];
  if (values.length < 3) return changePoints;

  for (let i = 1; i < values.length - 1; i++) {
    const prev = values[i - 1];
    const curr = values[i];
    const next = values[i + 1];
    
    const diff1 = Math.abs(curr - prev);
    const diff2 = Math.abs(next - curr);
    
    if (diff1 > threshold && diff2 < threshold) {
      changePoints.push(i);
    }
  }
  return changePoints;
}

export function forecastLinear(values: number[], steps: number): number[] {
  if (values.length < 2) return Array(steps).fill(values[0] || 0);
  const slope = trendSlope(values);
  const n = values.length;
  const intercept = (values.reduce((a, b) => a + b, 0) - slope * (n * (n - 1) / 2)) / n;
  
  const forecast: number[] = [];
  for (let i = 0; i < steps; i++) {
    forecast.push(intercept + slope * (n + i));
  }
  return forecast;
}

export function forecastExponential(values: number[], steps: number, alpha: number = 0.3): number[] {
  if (values.length === 0) return Array(steps).fill(0);
  const smoothed = exponentialSmoothing(values, alpha);
  const lastVal = smoothed[smoothed.length - 1];
  return Array(steps).fill(lastVal);
}
