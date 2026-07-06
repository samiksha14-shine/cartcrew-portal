import { X, FileText } from "lucide-react";
import { useState, useEffect } from "react";

function ViewDetailsDrawer({
  isAdmin,
  isOpen,
  onClose,
  order,
}) {
  const [approvedQty, setApprovedQty] =
    useState(0);

  useEffect(() => {
    if (order) {
      setApprovedQty(
        order.approvedQty ||
          order.orderedQty
      );
    }
  }, [order]);

  if (!isOpen || !order) return null;

  const totalValue =
    approvedQty * order.salePrice;


const handleApprove = () => {
  const confirmed = window.confirm(
    `Are you sure you want to approve Order ${order.orderNo}?\n\nApproved Qty: ${approvedQty}`
  );

  if (confirmed) {
    alert("Order Approved");
  }
};

const handleReject = () => {
  const confirmed = window.confirm(
    `Are you sure you want to reject Order ${order.orderNo}?`
  );

  if (confirmed) {
    alert("Order Rejected");
  }
};

const handleCancelOrder = () => {
  const confirmed = window.confirm(
    `Are you sure you want to cancel Order #${order.orderNo}?`
  );

  if (!confirmed) return;

  alert(`Order ${order.orderNo} cancelled.`);

  // Later:
  // Call Cancel API
  // Close Drawer
};  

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
              Review and approve order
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
                  Shipping Address
                </p>

                <p className="font-semibold mt-1">
                  {order.shippingAddress ||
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

              <div>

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
        Approved Quantity
      </span>

      {isAdmin ? (

<input
  type="number"
  value={approvedQty}
  onChange={(e)=>
    setApprovedQty(
      Number(e.target.value)
    )
  }
  className="
    w-[90px]
    border
    border-[#F28A24]
    rounded-xl
    px-3
    py-2
    text-center
    font-semibold
  "
/>

) : (

<span className="font-semibold">
  {approvedQty}
</span>

)}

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

          </div>

          {/* Documents */}

          <div className="bg-[#FFF6D9] rounded-[28px] p-6">

            <h3 className="font-bold text-xl mb-4">
              Documents
            </h3>

            {order.documents &&
            order.documents.length > 0 ? (

              <div className="flex flex-wrap gap-3">

                {order.documents?.map((doc) => (
  <button
    key={doc.id}
    onClick={() =>
      window.open(doc.url, "_blank")
    }
    className="
      flex
      items-center
      gap-2
      px-4
      py-3
      bg-white
      border
      border-slate-200
      rounded-xl
      text-[#213E74]
      font-medium
      hover:border-[#F28A24]
      transition
    "
  >
    <FileText size={16} />
    {doc.name}
  </button>
))}

              </div>

            ) : (

              <p className="text-slate-400">
                No documents uploaded
              </p>

            )}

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

<div
  className="
    bg-[#FFF5ED]
    border
    border-[#FFD8B0]
    rounded-2xl
    p-5
  "
>
  <p className="font-semibold text-[#D66A00]">
    ◉ Order Pending Approval
  </p>

  <p className="text-sm text-[#E07B13] mt-1">
    This order is awaiting approval and has not yet entered the procurement process.
  </p>
</div>

          {/* Footer */}

          {isAdmin ? (
  <div className="flex justify-end gap-4 pt-6 border-t border-slate-100">

    <button
      onClick={handleReject}
      className="
        px-8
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
      Reject Order
    </button>

    <button
      onClick={handleApprove}
      className="
        px-8
        py-3
        rounded-xl
        bg-[#F28A24]
        text-white
        font-semibold
        hover:opacity-90
        transition
      "
    >
      Approve Order
    </button>

  </div>
) : (
  <div className="flex justify-end pt-6 border-t border-slate-100">

    <button
      onClick={handleCancelOrder}
      className="
        px-8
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
      Cancel Order
    </button>

  </div>
)}

        </div>
      </div>
    </>
  );
}

export default ViewDetailsDrawer;