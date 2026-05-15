import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";
import { THEME } from "../utils/theme";

export default function ConfidenceChart({ result }) {
  const { confidence_scores, reconstruction_narrative } = result;

  const chartData = [
    { axis: "Ingredients", value: confidence_scores.ingredients },
    { axis: "Technique", value: confidence_scores.technique },
    { axis: "Spicing", value: confidence_scores.spicing },
    { axis: "Timing", value: confidence_scores.timing },
    { axis: "Cultural", value: confidence_scores.cultural_context },
  ];

  return (
    <div className="bg-surface border border-border rounded-2xl p-8 shadow-warm">
      <div className="flex items-baseline gap-3">
        <h2 className="font-display text-[22px] font-semibold text-text">
          Confidence Analysis
        </h2>
        <span className="font-arabic text-base text-text-muted" lang="ar">تحليل الثقة</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6 items-start mt-4">
        <div className="w-full max-w-[380px] h-[300px] mx-auto lg:mx-0">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={chartData}>
              <PolarGrid stroke={THEME.border} />
              <PolarAngleAxis
                dataKey="axis"
                tick={{ fontSize: 14, fontFamily: "IBM Plex Sans", fill: THEME.textMuted }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 100]}
                tick={false}
                axisLine={false}
              />
              <Radar
                dataKey="value"
                stroke={THEME.terracottaDark}
                fill={THEME.terracotta}
                fillOpacity={0.2}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-surface-warm border border-border-light rounded-xl p-6">
          <div className="flex items-center gap-2.5 mb-3">
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-terracotta/50 flex-none" fill="none" stroke="currentColor" strokeWidth="0.75" aria-hidden="true">
              <rect x="4" y="4" width="16" height="16" />
              <rect x="4" y="4" width="16" height="16" transform="rotate(45 12 12)" />
            </svg>
            <p className="font-display text-[15px] font-semibold text-terracotta-dark">
              How We Reconstructed This Dish
            </p>
          </div>
          <p className="text-sm text-text-secondary leading-relaxed max-w-[65ch]">
            {reconstruction_narrative}
          </p>
        </div>
      </div>
    </div>
  );
}
