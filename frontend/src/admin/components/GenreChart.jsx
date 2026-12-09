import {
  Bar,
  BarChart,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// Putih untuk peringkat 1, lalu makin redup
const shades = ["#ffffff", "#d4d4d4", "#a3a3a3", "#737373", "#525252", "#404040"];
const getShade = (i) => shades[Math.min(i, shades.length - 1)];

function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { genre, count } = payload[0].payload;
  return (
    <div className="rounded-lg border border-white/15 bg-neutral-900/95 px-3 py-2 shadow-xl backdrop-blur">
      <p className="text-[10px] font-medium uppercase tracking-widest text-white/50">
        {genre}
      </p>
      <p className="mt-0.5 text-sm font-semibold tabular-nums text-white">
        {count} film
      </p>
    </div>
  );
}

export default function GenreChart({ data }) {
  const height = Math.max(180, data.length * 44);

  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 0, right: 24, bottom: 0, left: 0 }}
          barCategoryGap={12}
        >
          <XAxis type="number" hide allowDecimals={false} />
          <YAxis
            type="category"
            dataKey="genre"
            width={84}
            axisLine={false}
            tickLine={false}
            tick={{
              fill: "rgba(255,255,255,0.7)",
              fontSize: 13,
              fontFamily: "Lato",
            }}
          />
          <Tooltip
            cursor={{ fill: "rgba(255,255,255,0.04)", radius: 6 }}
            content={<ChartTooltip />}
          />
          <Bar
            dataKey="count"
            radius={[0, 6, 6, 0]}
            barSize={20}
            background={{ fill: "rgba(255,255,255,0.05)", radius: 6 }}
            animationDuration={700}
          >
            {data.map((d, i) => (
              <Cell key={d.genre} fill={getShade(i)} />
            ))}
            <LabelList
              dataKey="count"
              position="right"
              style={{
                fill: "rgba(255,255,255,0.9)",
                fontWeight: 600,
                fontSize: 13,
                fontFamily: "Lato",
              }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}