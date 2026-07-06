import MainLayout from "../../components/layout/MainLayout";

import StatCard from "../../components/dashboard/StatCard";
import OrdersChart from "../../components/dashboard/OrdersChart";
import StatusChart from "../../components/dashboard/StatusChart";

function Dashboard() {
  const stats = [
    {
      count: 0,
      title: "Pending For Approval Level 1",
      bgColor: "bg-[#F4E8FF]",
      textColor: "text-purple-700",
      footerColor: "bg-[#DFC2FF]",
    },

    {
      count: 0,
      title: "Pending For Approval Level 2",
      bgColor: "bg-[#FFF0F2]",
      textColor: "text-rose-500",
      footerColor: "bg-[#FFD4DA]",
    },

    {
      count: 10,
      title: "Approved Orders",
      bgColor: "bg-[#EAF3FF]",
      textColor: "text-blue-600",
      footerColor: "bg-[#CBE2FF]",
    },

    {
      count: 2,
      title: "Go Down List",
      bgColor: "bg-[#E7FFE9]",
      textColor: "text-green-600",
      footerColor: "bg-[#B8FFBF]",
    },

    {
      count: 2,
      title: "To Be Dispatched",
      bgColor: "bg-[#FFF6D9]",
      textColor: "text-yellow-700",
      footerColor: "bg-[#F5F18E]",
    },

    {
      count: 0,
      title: "In Process",
      bgColor: "bg-[#FFF6D9]",
      textColor: "text-yellow-700",
      footerColor: "bg-[#F5F18E]",
    },

    {
      count: 11,
      title: "Invoice Generation",
      bgColor: "bg-[#E7FFE9]",
      textColor: "text-green-600",
      footerColor: "bg-[#B8FFBF]",
    },

    {
      count: 3,
      title: "AWB Generation",
      bgColor: "bg-[#F4E8FF]",
      textColor: "text-purple-700",
      footerColor: "bg-[#DFC2FF]",
    },

    {
      count: 11,
      title: "Completed Orders",
      bgColor: "bg-[#FFF0F2]",
      textColor: "text-rose-500",
      footerColor: "bg-[#FFD4DA]",
    },

    {
      count: 0,
      title: "Canceled Orders",
      bgColor: "bg-[#EAF3FF]",
      textColor: "text-blue-600",
      footerColor: "bg-[#CBE2FF]",
    },
  ];

  return (
    <MainLayout>
      <div className="space-y-8">

        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-5xl font-bold">
              Dashboard
            </h1>

            <p className="text-xl text-slate-500 mt-2">
              Welcome Back, Tanvi 👋
            </p>
          </div>

          <input
            type="date"
            className="border rounded-xl px-4 py-3"
          />
        </div>

        <div className="grid grid-cols-5 gap-5">
          {stats.map((item) => (
            <StatCard
              key={item.title}
              {...item}
            />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6">
          <OrdersChart />
          <StatusChart />
        </div>

      </div>
    </MainLayout>
  );
}

export default Dashboard;