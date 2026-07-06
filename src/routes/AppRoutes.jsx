import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login/Login";
import Home from "../pages/Home/Home";
import Dashboard from "../pages/Dashboard/Dashboard";
import NewOrder from "../pages/NewOrder/NewOrder";

import PendingApproval from "../pages/PendingApproval/PendingApproval";
import ApprovedOrders from "../pages/ApprovedOrders/ApprovedOrders";
import InProcessOrders from "../pages/InProcessOrders/InProcessOrders";
import CompletedOrders from "../pages/CompletedOrders/CompletedOrders";
import CancelledOrders from "../pages/CancelledOrders/CancelledOrders";
import UserReports from "../pages/UserReports/UserReports";

import ContactUs from "../pages/ContactUs/ContactUs";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/home" element={<Home />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/new-order" element={<NewOrder />} />

        <Route
          path="/pending-approval"
          element={<PendingApproval />}
        />

        <Route
          path="/approved-orders"
          element={<ApprovedOrders />}
        />

        <Route
          path="/inprocess-orders"
          element={<InProcessOrders />}
        />

        <Route
          path="/completed-orders"
          element={<CompletedOrders />}
        />

        <Route
          path="/cancelled-orders"
          element={<CancelledOrders />}
        />

        <Route
          path="/user-reports"
          element={<UserReports />}
        />
      
      <Route
  path="/contact-us"
  element={<ContactUs />}
/>

</Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;