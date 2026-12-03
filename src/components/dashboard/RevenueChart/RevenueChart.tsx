"use client";

import { useEffect, useId, useRef, useState } from "react";
import EmptyState from "@/components/ui/EmptyState/EmptyState";
import type { Stats } from "@/types/api";
import { formatCompactMoney, formatDay, formatMoney } from "@/utils/format";
import styles from "./RevenueChart.module.scss";

function niceMax(value: number) {
  if (value <= 0) return 1000;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  return ([1, 2, 4, 6, 8, 10].find((step) => step * magnitude >= value) ?? 10) * magnitude;
}

export default function RevenueChart({ days }: { days: Stats["revenueByDay"] }) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(640);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(280, Math.round(entry.contentRect.width))));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  if (days.length === 0) return <EmptyState title="Sem dados no período" />;

  const height = 240;
  const pad = { top: 12, right: 22, bottom: 28, left: 80 };
  const plotWidth = width - pad.left - pad.right;
  const plotHeight = height - pad.top - pad.bottom;
  const max = niceMax(Math.max(...days.map((day) => day.total)));
  const last = days.length - 1;
  const x = (i: number) => pad.left + (last ? (i / last) * plotWidth : plotWidth / 2);
  const y = (value: number) => pad.top + (1 - value / max) * plotHeight;
  const line = days.map((day, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(day.total).toFixed(1)}`).join(" ");
  const area = `${line} L${x(last).toFixed(1)} ${pad.top + plotHeight} L${x(0).toFixed(1)} ${pad.top + plotHeight} Z`;
  const column = last ? plotWidth / last : plotWidth;
  const labelEvery = Math.max(1, Math.ceil(48 / column));
  const best = days.reduce((top, day) => (day.total > top.total ? day : top), days[0]);
  const total = days.reduce((sum, day) => sum + day.total, 0);

  return (
    <div ref={ref}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-labelledby={`${id}-title ${id}-desc`}
        className={styles.chart}
      >
        <title id={`${id}-title`}>Faturamento diário dos últimos 14 dias</title>
        <desc id={`${id}-desc`}>
          {`De ${formatDay(days[0].date)} a ${formatDay(days[last].date)}, total de ${formatMoney(total)}. Maior faturamento em ${formatDay(best.date)}, com ${formatMoney(best.total)}.`}
        </desc>
        <defs>
          <linearGradient id={`${id}-fill`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0, 0.25, 0.5, 0.75, 1].map((fraction) => (
          <g key={fraction}>
            <line
              x1={pad.left}
              x2={width - pad.right}
              y1={y(fraction * max)}
              y2={y(fraction * max)}
              className={styles.gridLine}
              strokeDasharray={fraction ? "3 5" : undefined}
            />
            <text x={pad.left - 10} y={y(fraction * max)} dy="0.32em" textAnchor="end" className={styles.axisLabel}>
              {formatCompactMoney(fraction * max)}
            </text>
          </g>
        ))}

        <path d={area} fill={`url(#${id}-fill)`} />
        <path d={line} fill="none" className={styles.line} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />

        {days.map((day, i) => (
          <g key={day.date} className={styles.day}>
            {(last - i) % labelEvery === 0 && (
              <text x={x(i)} y={height - 8} textAnchor="middle" className={styles.axisLabel}>
                {formatDay(day.date)}
              </text>
            )}
            <line x1={x(i)} x2={x(i)} y1={pad.top} y2={pad.top + plotHeight} className={styles.guide} />
            <circle cx={x(i)} cy={y(day.total)} r={4} className={styles.point} strokeWidth={2} />
            <rect x={x(i) - column / 2} y={pad.top} width={column} height={plotHeight} fill="transparent">
              <title>{`${formatDay(day.date)}: ${formatMoney(day.total)}`}</title>
            </rect>
          </g>
        ))}
        <circle cx={x(last)} cy={y(days[last].total)} r={3.5} className={styles.lastPoint} />
      </svg>
    </div>
  );
}
