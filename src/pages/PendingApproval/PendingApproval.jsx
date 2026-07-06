import { useState } from "react";

import role from "../../config/role";

import MainLayout from "../../components/layout/MainLayout";

import FilterBar from "../../components/shared/FilterBar";
import OrdersTable from "../../components/pending-approval/OrdersTable";
import ViewDetailsDrawer from "../../components/pending-approval/ViewDetailsDrawer";

import * as XLSX from "xlsx";

function PendingApproval() {

    const [selectedOrder, setSelectedOrder] =
  useState(null);

const [drawerOpen, setDrawerOpen] =
  useState(false);

  const isAdmin = role === "admin";

const openDrawer = (order) => {
  setSelectedOrder(order);
  setDrawerOpen(true);
};

const closeDrawer = () => {
  setDrawerOpen(false);
};

const [selectedOrders, setSelectedOrders] =
  useState([]);

  const [searchTerm, setSearchTerm] =
  useState("");

  const [entries, setEntries] =
  useState(25);

  const orders = [
  {
  id: 1,
  orderNo: "CCT7549",
  userName: "Samiksha Shinde",
  department: "Marketing",
  orderDate: "20 Jun 2026",

  productName: "A4 Copier Paper",
  description: "500 Sheets Pack",

  image:
    "https://via.placeholder.com/120",

  orderedQty: 50,
  approvedQty: 50,

  salePrice: 250,

  shippingAddress:
    "Cart Crew Pvt Ltd, Andheri East, Mumbai - 400069",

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
  status: "Pending",
},
    {
  id: 2,
  orderNo: "CCT7550",
  userName: "Tanvi Thakur",
  department: "HR",
  orderDate: "19 Jun 2026",

  productName: "Ball Pen",
  description: "Blue Ink",

  image: "",

  orderedQty: 20,
  approvedQty: 20,

  salePrice: 15,

  shippingAddress: "",

  remarks: "",

  documents: [],

  amount: 300,
  status: "Pending",
},
   {
  id: 3,
  orderNo: "CCT7551",
  userName: "Rohit Sharma",
  department: "Admin",
  orderDate: "18 Jun 2026",

  productName: "Wireless Mouse",
  description: "Logitech M171",

  image:
    "https://via.placeholder.com/120",

  orderedQty: 5,
  approvedQty: 5,

  salePrice: 699,

  shippingAddress:
    "Cart Crew Pvt Ltd, BKC, Mumbai - 400051",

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
  status: "Approved",
},
   {
  id: 4,
  orderNo: "CCT7552",
  userName: "Priya Patil",
  department: "Accounts",
  orderDate: "17 Jun 2026",

  productName: "Desk Calculator",
  description: "12 Digit Display",

  image: "",

  orderedQty: 2,
  approvedQty: 2,

  salePrice: 850,

  shippingAddress:
    "Cart Crew Pvt Ltd, Thane West - 400601",

  remarks: "",

  documents: [],

  amount: 1700,
  status: "Cancelled",
},
  ];

  const filteredOrders = orders.filter((order) =>
  Object.values(order)
    .join(" ")
    .toLowerCase()
    .includes(searchTerm.toLowerCase())
);

const handleApproveSelected = () => {
  if (selectedOrders.length === 0) return;

  const confirmed = window.confirm(
    `Are you sure you want to approve ${selectedOrders.length} selected order(s)?`
  );

  if (confirmed) {
    alert(
      `${selectedOrders.length} order(s) approved`
    );
  }
};

const handleRejectSelected = () => {
  if (selectedOrders.length === 0) return;

  const confirmed = window.confirm(
    `Are you sure you want to reject ${selectedOrders.length} selected order(s)?`
  );

  if (confirmed) {
    alert(
      `${selectedOrders.length} order(s) rejected`
    );
  }
};

const handleCancelSelected = () => {
  const confirmed = window.confirm(
    `Are you sure you want to cancel ${selectedOrders.length} selected order(s)?`
  );

  if (!confirmed) return;

  alert(`${selectedOrders.length} order(s) cancelled.`);

  // API Integration Later
};

const exportToExcel = () => {
  const exportData = filteredOrders.map(
    (order) => ({
      "Order No": order.orderNo,
        "User Name": order.userName,
        "Product Name":
          order.productName,
          "Product Description":
          order.description,
        "Ordered Quantity":
          order.orderedQty,
          "Sale Price":
          order.salePrice,
        "Amount": order.amount,
        "Order Date":
          order.orderDate,
          "Shipping Address":
          order.shippingAddress,
    })
  );

  const worksheet =
    XLSX.utils.json_to_sheet(exportData);

  const workbook =
    XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Pending Orders"
  );

  XLSX.writeFile(
    workbook,
    "pending-orders.xlsx"
  );
};

  return (
    <MainLayout>
      <div className="space-y-8">

        <div className="bg-white rounded-[32px] p-8 flex items-center justify-between border border-slate-100">

  <div>
    <h1 className="text-5xl font-bold">
      Pending Approval
    </h1>

    <p className="text-slate-500 text-xl mt-2">
      Review and approve pending orders.
    </p>
  </div>

  <div className="hidden lg:flex items-center gap-4">

    <div className="w-20 h-20 rounded-full bg-[#FFF3E5] flex items-center justify-center text-4xl">
      ⏳
    </div>

  </div>

</div>

        <FilterBar
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
  entries={entries}
  setEntries={setEntries}
  onExport={exportToExcel}
/>

        <OrdersTable
  isAdmin={isAdmin}
  orders={filteredOrders.slice(
    0,
    entries
  )}
  onView={openDrawer}
  selectedOrders={selectedOrders}
  setSelectedOrders={setSelectedOrders}
  onApproveSelected={handleApproveSelected}
  onRejectSelected={handleRejectSelected}
  onCancelSelected={handleCancelSelected}
/>

<ViewDetailsDrawer
  isAdmin={isAdmin}
  isOpen={drawerOpen}
  onClose={closeDrawer}
  order={selectedOrder}
/>

      </div>
    </MainLayout>
  );
}

export default PendingApproval;