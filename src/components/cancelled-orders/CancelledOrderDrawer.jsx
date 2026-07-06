import { X, FileText } from "lucide-react";

function CancelledOrderDrawer({
  isOpen,
  onClose,
  order,
}) {
  if (!isOpen || !order) return null;

  const totalValue =
    order.approvedQty *
    order.salePrice;

  return (
    <>
      {/* Overlay */}

      <div
        className="fixed inset-0 bg-black/40 z-40"
        onClick={onClose}
      />

      {/* Drawer */}

      <div
        className="
          fixed
          top-0
          right-0
          h-screen
          w-[720px]
          bg-white
          z-50
          overflow-y-auto
          shadow-2xl
        "
      >
        {/* Header */}

        <div className="sticky top-0 bg-white border-b border-slate-200 px-8 py-6 flex justify-between items-center z-10">

          <div>
            <h2 className="text-3xl font-bold">
              Order #{order.orderNo}
            </h2>

            <p className="text-slate-500 mt-1">
              Cancelled order details
            </p>
          </div>

          <button
            onClick={onClose}
            className="
              p-2
              rounded-xl
              hover:bg-slate-100
            "
          >
            <X size={22} />
          </button>

        </div>

        {/* Content */}

        <div className="p-8 space-y-8">

          {/* Order Information */}

          <div className="bg-[#EAF3FF] rounded-[28px] p-6">

            <h3 className="font-bold text-xl mb-6">
              Order Information
            </h3>

            <div className="grid grid-cols-2 gap-x-10 gap-y-6">

              <div>
                <p className="text-slate-500 text-sm">
                  User Name
                </p>

                <p className="font-semibold mt-1">
                  {order.userName}
                </p>
              </div>

              <div>
                <p className="text-slate-500 text-sm">
                  Department
                </p>

                <p className="font-semibold mt-1">
                  {order.department}
                </p>
              </div>

              <div>
                <p className="text-slate-500 text-sm">
                  Order Date
                </p>

                <p className="font-semibold mt-1">
                  {order.orderDate}
                </p>
              </div>

              <div>
                <p className="text-slate-500 text-sm">
                  Current Status
                </p>

                <p className="font-semibold mt-1">
                  {order.currentStatus}
                </p>
              </div>

              <div>
  <p className="text-slate-500 text-sm">
    Billing Address
  </p>

  <p className="font-semibold mt-1">
    {order.billingAddress ||
      "Not Available"}
  </p>
</div>

<div>
  <p className="text-slate-500 text-sm">
    Delivery Address
  </p>

  <p className="font-semibold mt-1">
    {order.deliveryAddress ||
      "Not Available"}
  </p>
</div>

            </div>

          </div>

          {/* Product Information */}

          <div className="bg-[#F4E8FF] rounded-[28px] p-6">

            <h3 className="font-bold text-xl mb-5">
              Product Information
            </h3>

            <div className="bg-white rounded-[24px] p-5">

              {/* Top Section */}

              <div className="flex gap-5 mb-6">

                <div className="w-[100px] h-[100px] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 flex-shrink-0">

                  {order.image ? (
                    <img
                      src={order.image}
                      alt={order.productName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">
                      No Image
                    </div>
                  )}

                </div>

                <div className="flex flex-col justify-center">

                  <h4 className="text-2xl font-bold">
                    {order.productName}
                  </h4>

                  <p className="text-slate-500 mt-1">
                    {order.description}
                  </p>

                </div>

              </div>

              {/* Product Details */}

              <div className="space-y-4">

                <div className="flex justify-between items-center border-b border-slate-100 pb-3">

                  <span className="text-slate-500">
                    Ordered Quantity
                  </span>

                  <span className="font-semibold">
                    {order.orderedQty}
                  </span>

                </div>


                <div className="flex justify-between items-center border-b border-slate-100 pb-3">

                  <span className="text-slate-500">
                    Sale Price
                  </span>

                  <span className="font-semibold text-purple-700">
                    ₹{order.salePrice}
                  </span>

                </div>

                <div className="flex justify-between items-center">

                  <span className="text-slate-500">
                    Total Value
                  </span>

                  <span className="font-bold text-green-600 text-xl">
                    ₹{totalValue.toLocaleString()}
                  </span>

                </div>

              </div>

            </div>

          </div>


          {/* Remarks */}

          <div>

            <h3 className="font-bold text-xl mb-3">
              Requester Remarks
            </h3>

            <div className="bg-slate-50 border border-slate-100 rounded-[24px] p-6">

              {order.remarks ? (
                <p>{order.remarks}</p>
              ) : (
                <p className="italic text-slate-400">
                  No remarks provided
                </p>
              )}

            </div>

          </div>

          {/* Cancellation Banner */}

<div
  className="
    bg-red-50
    border
    border-red-200
    rounded-2xl
    p-5
  "
>
  <p className="font-semibold text-red-700">
    ✕ Order Cancelled
  </p>

  <p className="text-sm text-red-600 mt-1">
    This order has been cancelled and is no longer being processed.
  </p>
</div>

        </div>
      </div>
    </>
  );
}

export default CancelledOrderDrawer;