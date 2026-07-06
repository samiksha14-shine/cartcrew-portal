import MainLayout from "../../components/layout/MainLayout";

import NewOrderCategoryCard from "../../components/new-order/NewOrderCategoryCard";

import OrderStepper from "../../components/new-order/OrderStepper";
import RaiseRequestBanner from "../../components/new-order/RaiseRequestBanner";

import stationery from "../../assets/categories/stationery.png";
import itProducts from "../../assets/categories/it-products.png";
import printingPackaging from "../../assets/categories/printing-packaging.png";
import housekeeping from "../../assets/categories/housekeeping.png";
import corporateGifting from "../../assets/categories/corporate-gifting.png";
import pantryOffice from "../../assets/categories/pantry-office.png";

function NewOrder() {
  const categories = [
    {
      title: "Stationery Solutions",
      image: stationery,
      bgColor: "bg-[#F4E8FF]",
      textColor: "text-purple-700",
    },
    {
      title: "IT Products & Accessories",
      image: itProducts,
      bgColor: "bg-[#FFECEC]",
      textColor: "text-red-500",
    },
    {
      title: "Printing & Packaging Solutions",
      image: printingPackaging,
      bgColor: "bg-[#EAF3FF]",
      textColor: "text-blue-600",
    },
    {
      title: "Housekeeping Solutions",
      image: housekeeping,
      bgColor: "bg-[#FFF6D9]",
      textColor: "text-yellow-700",
    },
    {
      title: "Corporate Gifting",
      image: corporateGifting,
      bgColor: "bg-[#E7FFE9]",
      textColor: "text-green-700",
    },
    {
      title: "Pantry & Office Essentials",
      image: pantryOffice,
      bgColor: "bg-[#F4E8FF]",
      textColor: "text-purple-700",
    },
  ];

  return (
    <MainLayout>
      <div className="space-y-10">

        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-5xl font-bold">
              Create New Order
            </h1>

            <p className="text-slate-500 text-xl mt-2">
              Choose the products or services you need.
            </p>
          </div>

          <OrderStepper />
        </div>

        <div className="bg-white rounded-[32px] p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {categories.map((item) => (
              <NewOrderCategoryCard
                key={item.title}
                {...item}
              />
            ))}
          </div>
        </div>

        <RaiseRequestBanner />
      </div>
    </MainLayout>
  );
}

export default NewOrder;