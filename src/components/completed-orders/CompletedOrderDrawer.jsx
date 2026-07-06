import { X, FileText } from "lucide-react";

function CompletedOrderDrawer({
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
              Completed order details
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
      Approved By
    </p>

    <p className="font-semibold mt-1">
      {order.approvedBy}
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

<div className="bg-[#FFF6D9] rounded-[28px] p-6">

  <h3 className="font-bold text-xl mb-6">
    Invoice & Tracking Information
  </h3>

  <div className="grid grid-cols-2 gap-x-10 gap-y-6">

    <div>
      <p className="text-slate-500 text-sm">
        Invoice No
      </p>

      <p className="font-semibold mt-1">
        {order.invoiceNo}
      </p>
    </div>

    <div>
      <p className="text-slate-500 text-sm">
        Tally Invoice No
      </p>

      <p className="font-semibold mt-1">
        {order.tallyInvoiceNo}
      </p>
    </div>

    <div>
      <p className="text-slate-500 text-sm">
        Invoice Date
      </p>

      <p className="font-semibold mt-1">
        {order.invoiceDate}
      </p>
    </div>

    <div>
      <p className="text-slate-500 text-sm">
        Tracking No
      </p>

      <p className="font-semibold mt-1">
        {order.trackingNo}
      </p>
    </div>

    <div>
      <p className="text-slate-500 text-sm">
        Courier Service
      </p>

      <p className="font-semibold mt-1">
        {order.courierService}
      </p>
    </div>

    <div>
      <p className="text-slate-500 text-sm">
        Completed On
      </p>

      <p className="font-semibold mt-1">
        {order.completedOn}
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

              <div className="space-y-4">

                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <span className="text-slate-500">
                    Quantity
                  </span>

                  <span className="font-semibold">
                    {order.approvedQty}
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

          {/* Documents */}

          <div className="bg-[#EAF3FF] rounded-[28px] p-6">

            <h3 className="font-bold text-xl mb-4">
              Documents
            </h3>

            {order.documents &&
            order.documents.length > 0 ? (

              <div className="flex flex-wrap gap-3">

                {order.documents.map(
                  (doc) => (
                    <button
                      key={doc.id}
                      onClick={() =>
                        window.open(
                          doc.url,
                          "_blank"
                        )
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
                  )
                )}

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

            <div className="bg-slate-50 border border-slate-100 rounded-[24px] p-6 mb-4">

              {order.remarks ? (
                <p>{order.remarks}</p>
              ) : (
                <p className="italic text-slate-400">
                  No remarks provided
                </p>
              )}

            </div>

            <h3 className="font-bold text-xl mb-3">
              Job Remarks
            </h3>

            <div className="bg-slate-50 border border-slate-100 rounded-[24px] p-6">

              {order.jobRemark ? (
                <p>{order.jobRemark}</p>
              ) : (
                <p className="italic text-slate-400">
                  No job remarks available
                </p>
              )}

            </div>

          </div>

          {/* Completion Banner */}

          <div
            className="
              bg-green-50
              border
              border-green-200
              rounded-2xl
              p-5
            "
          >
            <p className="font-semibold text-green-700">
              ✓ Order Successfully Completed
            </p>

            <p className="text-sm text-green-600 mt-1">
              Completed on{" "}
              {order.completedOn}
            </p>

          </div>

        </div>
      </div>
    </>
  );
}

export default CompletedOrderDrawer;