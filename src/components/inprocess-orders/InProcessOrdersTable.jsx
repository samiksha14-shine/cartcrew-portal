function InProcessOrdersTable({
  orders,
  onView,
}) {

    const getStatusColor = (status) => {
      switch (status) {
        case "Processing":
          return "bg-blue-100 text-blue-700";
    
        case "Vendor Assigned":
          return "bg-purple-100 text-purple-700";
    
        case "Awaiting Dispatch":
          return "bg-yellow-100 text-yellow-700";
    
        case "Dispatch In Progress":
          return "bg-orange-100 text-orange-700";
    
        default:
          return "bg-slate-100 text-slate-700";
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
      <div className="overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-50">
            <tr>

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
  Current Status
</th>

              <th className="px-5 py-5 text-left">
                Amount
              </th>

              <th className="px-5 py-5 text-left">
                Action
              </th>

            </tr>
          </thead>

          <tbody>

            {orders.map((order) => (
              <tr
                key={order.id}
                className="
                  border-t
                  border-slate-100
                  hover:bg-slate-50
                  transition
                "
              >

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
  <span
  className={`
    inline-flex
    px-3
    py-1
    rounded-full
    text-xs
    font-semibold
    ${getStatusColor(order.currentStatus)}
  `}
>
  {order.currentStatus}
</span>
</td>

                <td className="px-6 py-5 font-semibold text-green-600">
                  ₹{order.amount.toLocaleString()}
                </td>

                <td className="px-5 py-5">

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

export default InProcessOrdersTable;