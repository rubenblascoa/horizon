import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from './Card';
import { cn } from '../lib/utils';
import { Loader2, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export interface MetricCardProps {
  title: string;
  value: number;
  unit?: string;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: string;
  icon?: React.ReactNode;
  description?: string;
  loading?: boolean;
  className?: string;
}

function Counter({ from, to }: { from: number; to: number }) {
  const [count, setCount] = useState(from);

  useEffect(() => {
    let startTime: number | null = null;
    const duration = 1000;
    
    const animate = (time: number) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      
      const currentCount = from + (to - from) * (0.5 - Math.cos(progress * Math.PI) / 2);
      setCount(currentCount);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [from, to]);

  const formatted = count % 1 !== 0 ? count.toFixed(1) : Math.round(count).toString();
  return <span>{formatted}</span>;
}

export function MetricCard({
  title,
  value,
  unit,
  trend,
  trendValue,
  icon,
  description,
  loading = false,
  className,
}: MetricCardProps) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendColor = trend === 'up' ? 'text-green-500' : trend === 'down' ? 'text-red-500' : 'text-gray-500';

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {icon && <div className="text-muted-foreground h-4 w-4">{icon}</div>}
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex items-center justify-center h-[52px]">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <>
            <div className="text-2xl font-bold flex items-baseline gap-1">
              <Counter from={0} to={value} />
              {unit && <span className="text-sm font-normal text-muted-foreground">{unit}</span>}
            </div>
            {(trend || description) && (
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                {trend && (
                  <span className={cn("flex items-center font-medium", trendColor)}>
                    <TrendIcon className="h-3 w-3 mr-1" />
                    {trendValue}
                  </span>
                )}
                {description && <span>{description}</span>}
              </p>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
