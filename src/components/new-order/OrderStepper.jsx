function OrderStepper() {
  const steps = [
    "Select Category",
    "Add Items",
    "Order Details",
    "Review & Submit",
  ];

  return (
    <div className="flex items-center justify-center gap-8">
      {steps.map((step, index) => (
        <div
          key={step}
          className="flex items-center"
        >
          <div className="flex flex-col items-center">
            <div
              className={`
                w-10 h-10 rounded-full
                flex items-center justify-center
                font-semibold
                ${
                  index === 0
                    ? "bg-[#F28A24] text-white"
                    : "border border-slate-300 text-slate-400"
                }
              `}
            >
              {index + 1}
            </div>

            <span
              className={`mt-2 text-sm ${
                index === 0
                  ? "text-black font-medium"
                  : "text-slate-400"
              }`}
            >
              {step}
            </span>
          </div>

          {index < steps.length - 1 && (
            <div className="w-20 h-[1px] bg-slate-300 mb-6" />
          )}
        </div>
      ))}
    </div>
  );
}

export default OrderStepper;