function CompletedOrdersTable({
  orders,
  onView,
  selectedOrders,
  setSelectedOrders,
  onPrintSelected,
}) {
  const handleSelectAll = () => {
    if (
      selectedOrders.length ===
      orders.length
    ) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(
        orders.map(
          (order) => order.id
        )
      );
    }
  };

  const handleSelectOrder = (
    id
  ) => {
    if (
      selectedOrders.includes(id)
    ) {
      setSelectedOrders(
        selectedOrders.filter(
          (orderId) =>
            orderId !== id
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
      {selectedOrders.length >
        0 && (
        <div
          className="
            mx-6
            mt-6
            mb-2
            px-6
            py-4
            rounded-2xl
            border
            bg-[#FFF8EF]
border-[#FFE0BD]
            flex
            items-center
            justify-between
          "
        >
          <div className="flex items-center gap-3">

            <div
              className="
                w-10
                h-10
                rounded-full
                bg-[#F28A24]
                text-white
                flex
                items-center
                justify-center
                font-bold
              "
            >
              {
                selectedOrders.length
              }
            </div>

            <div>
              <p className="font-semibold text-slate-800">
                Orders Selected
              </p>

              <p className="text-sm text-slate-500">
                Ready for
                printing
              </p>
            </div>

          </div>

          <button
            onClick={
              onPrintSelected
            }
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
            Print Selected (
            {
              selectedOrders.length
            }
            )
          </button>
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
                  onChange={
                    handleSelectAll
                  }
                />
              </th>

              <th className="px-5 py-5 text-left">
                Order No
              </th>

              <th className="px-5 py-5 text-left">
                User Name
              </th>

              <th className="px-5 py-5 text-left">
                Invoice No
              </th>

              <th className="px-5 py-5 text-left">
                Tracking No
              </th>

              <th className="px-5 py-5 text-left">
                Product Name
              </th>

              <th className="px-5 py-5 text-left">
                Approved By
              </th>

              <th className="px-5 py-5 text-left">
                Action
              </th>

            </tr>
          </thead>

          <tbody>

            {orders.map(
              (order) => (
                <tr
                  key={
                    order.id
                  }
                  className="
                    border-t
                    border-slate-100
                    hover:bg-slate-50
                    transition
                  "
                >
                  <td className="px-5 py-5">
                    <input
                      type="checkbox"
                      checked={selectedOrders.includes(
                        order.id
                      )}
                      onChange={() =>
                        handleSelectOrder(
                          order.id
                        )
                      }
                    />
                  </td>

                  <td className="px-6 py-5 font-semibold text-[#213E74] whitespace-nowrap">
                    #
                    {
                      order.orderNo
                    }
                  </td>

                  <td className="px-6 py-5 whitespace-nowrap">
                    {
                      order.userName
                    }
                  </td>

                  <td className="px-6 py-5 whitespace-nowrap">
                    {
                      order.invoiceNo
                    }
                  </td>

                  <td className="px-6 py-5 whitespace-nowrap">
                    {
                      order.trackingNo
                    }
                  </td>

                  <td className="px-6 py-5 font-medium">
                    {
                      order.productName
                    }
                  </td>

                  <td className="px-6 py-5">
                    {
                      order.approvedBy
                    }
                  </td>

                  <td className="px-5 py-5">

                    <button
                      onClick={() =>
                        onView(
                          order
                        )
                      }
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
              )
            )}

          </tbody>

        </table>
      </div>
    </div>
  );
}

export default CompletedOrdersTable;