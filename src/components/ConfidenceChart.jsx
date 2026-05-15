import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";

export default function ConfidenceChart({ result }) {
  const { confidence_scores, reconstruction_narrative } = result;

  const chartData = [
    { axis: "Ingredients", value: confidence_scores.ingredients },
    { axis: "Technique", value: confidence_scores.technique },
    { axis: "Spicing", value: confidence_scores.spicing },
    { axis: "Timing", value: confidence_scores.timing },
    { axis: "Cultural Context", value: confidence_scores.cultural_context },
  ];

  return (
    <div className="bg-surface border border-border rounded-2xl p-8 shadow-warm">
      <h2 className="font-display text-[22px] font-semibold text-text">
        Confidence Analysis
      </h2>

      <div className="w-[320px] h-[280px] mx-auto my-4">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={chartData}>
            <PolarGrid stroke="#D4C5B2" />
            <PolarAngleAxis
              dataKey="axis"
              tick={{ fontSize: 12, fontFamily: "IBM Plex Sans", fill: "#78786E" }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={false}
              axisLine={false}
            />
            <Radar
              dataKey="value"
              stroke="#C2703E"
              fill="#C2703E"
              fillOpacity={0.2}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-5 pl-6 py-5 pr-6 border-l-[3px] border-terracotta bg-terracotta/[0.03] rounded-r-xl">
        <p className="font-display text-[15px] font-semibold text-terracotta mb-2">
          How We Reconstructed This Dish
        </p>
        <p className="text-sm text-text-secondary leading-relaxed">
          {reconstruction_narrative}
        </p>
      </div>
    </div>
  );
}
