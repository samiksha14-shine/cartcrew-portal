import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

function StatusChart() {
  const data = [
    { name: "Approved", value: 10, color: "#5B8DEF" },
    { name: "In Process", value: 0, color: "#FF7A00" },
    { name: "To Dispatch", value: 2, color: "#F6C453" },
    { name: "Completed", value: 11, color: "#58D96F" },
    { name: "Cancelled", value: 0, color: "#FF4B7D" },
  ];

  const total = data.reduce(
    (sum, item) => sum + item.value,
    0
  );

  return (
    <div className="bg-white rounded-[32px] p-6 h-[370px] shadow-sm">
      <h2 className="text-3xl font-bold mb-6">
        Orders Status Distribution
      </h2>

      <div className="grid grid-cols-2 h-full">
        <div className="relative h-[260px]">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={data}
                innerRadius={70}
                outerRadius={110}
                dataKey="value"
                animationDuration={1500}
              >
                {data.map((item) => (
                  <Cell
                    key={item.name}
                    fill={item.color}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <h2 className="text-5xl font-bold">
              {total}
            </h2>

            <p className="text-slate-500">
              Total Orders
            </p>
          </div>
        </div>

        <div className="space-y-5 flex flex-col justify-center">
          {data.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-4 h-4 rounded-full"
                  style={{
                    backgroundColor: item.color,
                  }}
                />

                <span>{item.name}</span>
              </div>

              <span className="text-slate-500 text-sm">
                {item.value} (
                {total > 0
                  ? (
                      (item.value / total) *
                      100
                    ).toFixed(1)
                  : 0}
                %)
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default StatusChart;