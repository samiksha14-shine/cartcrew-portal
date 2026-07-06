import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function OrdersChart() {
  const data = [
    { day: "Mon", thisWeek: 8, lastWeek: 2 },
    { day: "Tue", thisWeek: 18, lastWeek: 8 },
    { day: "Wed", thisWeek: 24, lastWeek: 6 },
    { day: "Thu", thisWeek: 20, lastWeek: 10 },
    { day: "Fri", thisWeek: 14, lastWeek: 6 },
    { day: "Sat", thisWeek: 25, lastWeek: 10 },
    { day: "Sun", thisWeek: 8, lastWeek: 4 },
  ];

  return (
    <div className="bg-white rounded-[32px] p-6 h-[370px] shadow-sm">
      <div className="flex justify-between mb-8">
        <h2 className="text-3xl font-bold">
          Orders Overview
        </h2>

        <select className="border border-slate-200 rounded-xl px-4 py-2">
          <option>This Week</option>
        </select>
      </div>

      <ResponsiveContainer width="100%" height="80%">
        <LineChart data={data}>
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="thisWeek"
            stroke="#E67E22"
            strokeWidth={3}
            animationDuration={1500}
          />

          <Line
            type="monotone"
            dataKey="lastWeek"
            stroke="#CFCFCF"
            strokeWidth={3}
            animationDuration={1500}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default OrdersChart;