import { useState } from "react";
import * as XLSX from "xlsx";

import MainLayout from "../../components/layout/MainLayout";

import FilterBar from "../../components/shared/FilterBar";

import CompletedFilters from "../../components/completed-orders/CompletedFilters";
import CompletedOrdersTable from "../../components/completed-orders/CompletedOrdersTable";
import CompletedOrderDrawer from "../../components/completed-orders/CompletedOrderDrawer";

function CompletedOrders() {
  const [selectedOrder, setSelectedOrder] =
    useState(null);

  const [drawerOpen, setDrawerOpen] =
    useState(false);

  const [selectedOrders, setSelectedOrders] =
    useState([]);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [entries, setEntries] =
    useState(25);

  const [fromDate, setFromDate] =
    useState("");

  const [toDate, setToDate] =
    useState("");

  const [department, setDepartment] =
    useState("");

  const [employee, setEmployee] =
    useState("");

  const openDrawer = (order) => {
    setSelectedOrder(order);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
  };

  const handlePrintSelected = () => {
    if (selectedOrders.length === 0) return;

    window.print();
  };

  const orders = [
    {
      id: 1,
      orderNo: "CCT7549",
      userName: "Samiksha Shinde",
      department: "Marketing",
      orderDate: "20 Jun 2026",

      invoiceNo: "INV-1001",
      tallyInvoiceNo: "TLY-1001",
      trackingNo: "TRK784512",
      invoiceDate: "25 Jun 2026",
      courierService: "Blue Dart",
      approvedBy: "Admin User",
      completedOn: "26 Jun 2026",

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

      jobRemark:
        "Delivered successfully.",

      documents: [
        {
          id: 1,
          name: "Quotation.pdf",
          url: "https://api.cartcrew.com/uploads/quotation.pdf",
        },
        {
          id: 2,
          name: "GST Certificate.pdf",
          url: "https://api.cartcrew.com/uploads/gst.pdf",
        },
      ],

      amount: 12500,
    },

    {
      id: 2,
      orderNo: "CCT7550",
      userName: "Tanvi Thakur",
      department: "HR",
      orderDate: "19 Jun 2026",

      invoiceNo: "INV-1002",
      tallyInvoiceNo: "TLY-1002",
      trackingNo: "TRK784513",
      invoiceDate: "24 Jun 2026",
      courierService: "DTDC",
      approvedBy: "Purchase Manager",
      completedOn: "25 Jun 2026",

      productName: "Ball Pen",
      description: "Blue Ink",

      image: "",

      orderedQty: 20,
      approvedQty: 20,

      salePrice: 15,

      billingAddress: "",
      deliveryAddress: "",

      remarks: "",
      jobRemark: "",

      documents: [],

      amount: 300,
    },
  ];

const filteredOrders = orders.filter(
  (order) => {
    const matchesSearch =
      Object.values(order)
        .join(" ")
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        );

    const matchesDepartment =
      !department ||
      order.department ===
        department;

    const matchesEmployee =
      !employee ||
      order.userName ===
        employee;

    const orderDate = new Date(
      order.orderDate
    );

    const matchesFromDate =
      !fromDate ||
      orderDate >=
        new Date(fromDate);

    const matchesToDate =
      !toDate ||
      orderDate <=
        new Date(toDate);

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesEmployee &&
      matchesFromDate &&
      matchesToDate
    );
  }
);

  const exportToExcel = () => {
    const exportData =
      filteredOrders.map((order) => ({
        "Order No": order.orderNo,
        "User Name": order.userName,
        "Invoice No": order.invoiceNo,
        "Tracking No": order.trackingNo,
        "Product Name":
          order.productName,
        "Approved By":
          order.approvedBy,
        Amount: order.amount,
        "Completed On":
          order.completedOn,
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
      "Completed Orders"
    );

    XLSX.writeFile(
      workbook,
      "Completed-Orders.xlsx"
    );
  };

  return (
    <MainLayout>
      <div className="space-y-8">

        <div className="bg-white rounded-[32px] p-8 flex items-center justify-between border border-slate-100">

          <div>
            <h1 className="text-5xl font-bold">
              Completed Orders
            </h1>

            <p className="text-slate-500 text-xl mt-2">
              View all completed orders.
            </p>
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-[#E8FFF1] flex items-center justify-center text-4xl">
              🎉
            </div>
          </div>

        </div>

        <CompletedFilters
          fromDate={fromDate}
          setFromDate={setFromDate}
          toDate={toDate}
          setToDate={setToDate}
          department={department}
          setDepartment={setDepartment}
          employee={employee}
          setEmployee={setEmployee}
        />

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

        <CompletedOrdersTable
          orders={filteredOrders.slice(
            0,
            entries
          )}
          onView={openDrawer}
          selectedOrders={
            selectedOrders
          }
          setSelectedOrders={
            setSelectedOrders
          }
          onPrintSelected={
            handlePrintSelected
          }
        />

        <CompletedOrderDrawer
          isOpen={drawerOpen}
          onClose={closeDrawer}
          order={selectedOrder}
        />

      </div>
    </MainLayout>
  );
}

export default CompletedOrders;