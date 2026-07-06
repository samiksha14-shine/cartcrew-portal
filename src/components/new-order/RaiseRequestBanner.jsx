import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function RaiseRequestBanner() {
const navigate = useNavigate();

  return (
    <div className="bg-[#EAF3FF] rounded-[28px] p-8 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <div className="text-6xl">
          📝
        </div>

        <div>
          <h2 className="text-3xl font-bold">
            Can't find the right category?
          </h2>

          <p className="text-slate-500 text-lg mt-2">
            Raise a request for any product or service not listed here.
          </p>
        </div>
      </div>

      <button className="bg-white px-8 py-4 rounded-xl flex items-center gap-3 font-semibold text-[#213E74] shadow-sm"
        onClick={() => navigate("/contact-us")}
        >
        Raise Request
        <ChevronRight size={18} />
      </button>
    </div>
  );
}

export default RaiseRequestBanner;