import { useState } from "react";
import * as XLSX from "xlsx";

import MainLayout from "../../components/layout/MainLayout";

import FilterBar from "../../components/shared/FilterBar";
import InProcessOrdersTable from "../../components/inprocess-orders/InProcessOrdersTable";
import InProcessOrderDrawer from "../../components/inprocess-orders/InProcessOrderDrawer";

function InProcessOrders() {
  const [selectedOrder, setSelectedOrder] =
    useState(null);

  const [drawerOpen, setDrawerOpen] =
    useState(false);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [entries, setEntries] =
    useState(25);

  const openDrawer = (order) => {
    setSelectedOrder(order);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
  };

  const orders = [
    {
      id: 1,
      orderNo: "CCT7549",
      userName: "Samiksha Shinde",
      department: "Marketing",
      orderDate: "20 Jun 2026",

      currentStatus: "Processing",

      productName: "A4 Copier Paper",
      description: "500 Sheets Pack",

      image:
        "https://via.placeholder.com/120",

      orderedQty: 50,
      approvedQty: 50,

      salePrice: 250,

        billingAddress:
  "Cart Crew Pvt Ltd, Head Office, Andheri East, Mumbai - 400069",

deliveryAddress:
  "Cart Crew Warehouse, Bhiwandi, Thane - 421302",

      remarks:
        "Need urgent delivery before Friday.",

      documents: [
  {
    id: 1,
    name: "Quotation.pdf",
    url: "https://api.cartcrew.com/uploads/quotation.pdf"
  },
  {
    id: 2,
    name: "GST Certificate.pdf",
    url: "https://api.cartcrew.com/uploads/gst.pdf"
  }
],

      amount: 12500,
    },

    {
      id: 2,
      orderNo: "CCT7550",
      userName: "Tanvi Thakur",
      department: "HR",
      orderDate: "19 Jun 2026",

      currentStatus: "Vendor Assigned",

      productName: "Ball Pen",
      description: "Blue Ink",

      image: "",

      orderedQty: 20,
      approvedQty: 20,

      salePrice: 15,

      billingAddress:
  "",

deliveryAddress:
  "",

      remarks: "",
      

      documents: [],

      amount: 300,
    },

    {
      id: 3,
      orderNo: "CCT7551",
      userName: "Rohit Sharma",
      department: "Admin",
      orderDate: "18 Jun 2026",

      currentStatus: "Awaiting Dispatch",

      productName: "Wireless Mouse",
      description: "Logitech M171",

      image:
        "https://via.placeholder.com/120",

      orderedQty: 5,
      approvedQty: 5,

      salePrice: 699,

        billingAddress:
  "Cart Crew Pvt Ltd, Head Office, Andheri East, Mumbai - 400069",

deliveryAddress:
  "Cart Crew Warehouse, Bhiwandi, Thane - 421302",

      remarks:
        "Required for new employees joining this month.",

      documents: [
  {
    id: 1,
    name: "Mouse_Specification.pdf",
    url: "https://api.cartcrew.com/uploads/Mouse_Specification.pdf"
  }
],
      amount: 3495,
    },

    {
      id: 4,
      orderNo: "CCT7552",
      userName: "Priya Patil",
      department: "Accounts",
      orderDate: "17 Jun 2026",

      currentStatus: "Dispatch In Progress",

      productName: "Desk Calculator",
      description: "12 Digit Display",

      image: "",

      orderedQty: 2,
      approvedQty: 2,

      salePrice: 850,

        billingAddress:
  "Cart Crew Pvt Ltd, Head Office, Andheri East, Mumbai - 400069",

deliveryAddress:
  "Cart Crew Warehouse, Bhiwandi, Thane - 421302",  

      remarks: "",

      documents: [],

      amount: 1700,
    },
  ];

  const filteredOrders = orders.filter(
    (order) =>
      Object.values(order)
        .join(" ")
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )
  );

  const exportToExcel = () => {
    const exportData =
      filteredOrders.map((order) => ({
        "Order No": order.orderNo,
        "User Name": order.userName,
        "Product Name":
          order.productName,
          "Product Description":
          order.description,
        "Quantity":
          order.orderedQty,
          "Current Status":
          order.currentStatus,
        "Amount": order.amount,
        "Order Date":
          order.orderDate,
          "Billing Address":
          order.billingAddress,
          "Delivery Address":
          order.deliveryAddress,
      }));

      

    const worksheet =
      XLSX.utils.json_to_sheet(
        exportData
      );

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "In Process Orders"
    );

    XLSX.writeFile(
      workbook,
      "InProcess-Orders.xlsx"
    );
  };

  return (
    <MainLayout>
      <div className="space-y-8">

        <div className="bg-white rounded-[32px] p-8 flex items-center justify-between border border-slate-100">

          <div>
            <h1 className="text-5xl font-bold">
              InProcess Orders
            </h1>

            <p className="text-slate-500 text-xl mt-2">
              View all InProcess
              orders.
            </p>
          </div>

          <div className="hidden lg:flex items-center gap-4">

            <div className="w-20 h-20 rounded-full bg-[#EAF3FF] flex items-center justify-center text-4xl">
  🔄
</div>

          </div>

        </div>

        <FilterBar
          searchTerm={searchTerm}
          setSearchTerm={
            setSearchTerm
          }
          entries={entries}
          setEntries={setEntries}
          onExport={
            exportToExcel
          }
        />

        <InProcessOrdersTable
          orders={filteredOrders.slice(
            0,
            entries
          )}
          onView={openDrawer}
        />

        <InProcessOrderDrawer
          isOpen={drawerOpen}
          onClose={closeDrawer}
          order={selectedOrder}
        />

      </div>
    </MainLayout>
  );
}

export default InProcessOrders;