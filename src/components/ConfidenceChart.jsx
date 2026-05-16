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
    <section className="bg-surface border border-border rounded-[14px] p-7" aria-label="Confidence analysis">
      <div className="flex items-baseline gap-2.5">
        <h2 className="font-display text-[22px] font-semibold text-text">Confidence Analysis</h2>
        <span className="font-arabic text-base text-text-muted" lang="ar">تحليل الثقة</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-7 items-start mt-4">
        <div className="w-full max-w-[340px] h-[300px] mx-auto lg:mx-0" role="img" aria-label={`Radar chart: Ingredients ${confidence_scores.ingredients}%, Technique ${confidence_scores.technique}%, Spicing ${confidence_scores.spicing}%, Timing ${confidence_scores.timing}%, Cultural ${confidence_scores.cultural_context}%`}>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={chartData}>
              <PolarGrid stroke={THEME.border} />
              <PolarAngleAxis
                dataKey="axis"
                tick={{ fontSize: 12, fontFamily: "IBM Plex Sans", fill: THEME.textMuted }}
              />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar
                dataKey="value"
                stroke={THEME.terracottaDark}
                fill={THEME.terracotta}
                fillOpacity={0.15}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-surface-warm border border-border rounded-[10px] p-5">
          <div className="flex items-center gap-2 mb-3">
            <svg className="w-4 h-4 opacity-50 flex-none" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <polygon points="8,2 12,8 8,14 4,8" stroke="currentColor" strokeWidth="1" className="text-terracotta" />
              <line x1="2" y1="8" x2="4" y2="8" stroke="currentColor" strokeWidth="0.8" className="text-sand" />
              <line x1="12" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="0.8" className="text-sand" />
            </svg>
            <p className="font-display text-[14px] font-semibold text-terracotta-dark">
              How We Reconstructed This Dish
            </p>
          </div>
          <p className="text-sm text-text-secondary leading-relaxed">
            {reconstruction_narrative}
          </p>
        </div>
      </div>
    </section>
  );
}
