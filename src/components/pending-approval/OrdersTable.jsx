import {
  Eye,
} from "lucide-react";

function OrdersTable({
  isAdmin,
  orders,
  onView,
  selectedOrders,
  setSelectedOrders,
  onApproveSelected,
  onRejectSelected,
   onCancelSelected,
}) {

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      case "Approved":
        return "bg-green-100 text-green-700";

      case "Cancelled":
        return "bg-red-100 text-red-600";

      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  const handleSelectAll = () => {
    if (selectedOrders.length === orders.length) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(
        orders.map((order) => order.id)
      );
    }
  };

  const handleSelectOrder = (id) => {
    if (selectedOrders.includes(id)) {
      setSelectedOrders(
        selectedOrders.filter(
          (orderId) => orderId !== id
        )
      );
    } else {
      setSelectedOrders([
        ...selectedOrders,
        id,
      ]);
    }
  };

  

  return (
   <div
  className="
    bg-white
    rounded-[32px]
    overflow-hidden
    border
    border-slate-100
    shadow-[0_4px_20px_rgba(0,0,0,0.03)]
  "
>


{selectedOrders.length > 0 && (
 <div
  className={`
    mx-6
    mt-6
    mb-2
    px-6
    py-4
    rounded-2xl
    flex
    items-center
    justify-between
    ${
      isAdmin
        ? "border border-[#FFE0BD] bg-[#FFF8EF]"
        : "border border-red-200 bg-red-50"
    }
  `}
>
    {/* Left Section */}

    <div className="flex items-center gap-3">
      <div
  className={`
    w-10
    h-10
    rounded-full
    text-white
    flex
    items-center
    justify-center
    font-bold
    ${
      isAdmin
        ? "bg-[#F28A24]"
        : "bg-red-500"
    }
  `}
>
        {selectedOrders.length}
      </div>

      <div>
        <p
  className={`font-semibold ${
    isAdmin
      ? "text-slate-800"
      : "text-red-700"
  }`}
>
  Orders Selected
</p>

<p
  className={`text-sm ${
    isAdmin
      ? "text-slate-500"
      : "text-red-500"
  }`}
>
  {isAdmin
    ? "Ready for approval"
    : "Ready to cancel"}
</p>
      </div>
    </div>

    {/* Right Section */}

    {isAdmin ? (
      <div className="flex items-center gap-3">

        <button
          onClick={onRejectSelected}
          className="
            px-5
            py-3
            rounded-xl
            border
            border-red-200
            text-red-600
            font-semibold
            hover:bg-red-50
            transition
          "
        >
          Reject Selected ({selectedOrders.length})
        </button>

        <button
          onClick={onApproveSelected}
          className="
            bg-[#F28A24]
            text-white
            px-5
            py-3
            rounded-xl
            font-semibold
            hover:opacity-90
            transition
          "
        >
          Approve Selected ({selectedOrders.length})
        </button>

      </div>
    ) : (
      <button
  onClick={onCancelSelected}
  className="
    px-5
    py-3
    rounded-xl
    bg-red-600
    text-white
    font-semibold
    hover:bg-red-700
    transition
  "
>
        Cancel Selected ({selectedOrders.length})
      </button>
    )}
  </div>
)}

      <div className="overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-50">
            <tr>

              <th className="px-5 py-5 text-left">
                <input
  type="checkbox"
  checked={
    selectedOrders.length ===
      orders.length &&
    orders.length > 0
  }
  onChange={handleSelectAll}
/>
              </th>

              <th className="px-5 py-5 text-left">
                Order No
              </th>

              <th className="px-5 py-5 text-left">
                User Name
              </th>

              <th className="px-5 py-5 text-left">
                Order Date
              </th>


              <th className="px-6 py-5 text-left">
  Product Name
</th>

<th className="px-6 py-5 text-center">
  Quantity
</th>

              <th className="px-5 py-5 text-left">
                Amount
              </th>

              <th className="px-4 py-5 text-left pl-6 w-[140px]">
  Action
</th>

            </tr>
          </thead>

          <tbody>

            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-t border-slate-100 hover:bg-slate-50 transition"
              >
                <td className="px-5 py-5">
                  <input
  type="checkbox"
  checked={selectedOrders.includes(order.id)}
  onChange={() =>
    handleSelectOrder(order.id)
  }
/>
                </td>

                <td className="px-6 py-5 font-semibold text-[#213E74]">
                  #{order.orderNo}
                </td>

               <td className="px-6 py-5 whitespace-nowrap">
  {order.userName}
</td>

                <td className="px-6 py-5 whitespace-nowrap">
  {order.orderDate}
</td>

<td className="px-6 py-5 font-medium">
  {order.productName}
</td>

                <td className="px-6 py-5 text-center">
  {order.orderedQty}
</td>

                <td className="px-6 py-5 font-semibold text-green-600">
                  ₹{order.amount.toLocaleString()}
                </td>

                

                <td className="px-4 py-5 min-w-[120px]">
                 <button
  onClick={() => onView(order)}
  className="
    text-[#213E74]
    text-sm
    font-medium
    underline
    underline-offset-2
    whitespace-nowrap
    transition-all
    hover:text-[#F28A24]
    group
  "
>
  View Details

  <span
    className="
      ml-1
      opacity-0
      group-hover:opacity-100
      transition-all
    "
  >
    →
  </span>
</button>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default OrdersTable;