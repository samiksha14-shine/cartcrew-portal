import {
  Search,
  Mail,
  ShoppingCart,
  ChevronDown,
} from "lucide-react";

function Navbar() {
  return (
    <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between">
      <div className="relative w-[430px]">
        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          placeholder="Search anything..."
          className="w-full border border-slate-300 rounded-full py-3 pl-12 pr-4 outline-none"
        />
      </div>

      <div className="flex items-center gap-5">
        <button className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center">
          <Mail size={20} />
        </button>

        <button className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center">
          <ShoppingCart size={20} />
        </button>

        <div className="h-10 w-px bg-slate-300"></div>

        <button className="flex items-center gap-3">
          <div>
            <h4 className="font-semibold text-right">
              Tanvi Thakur
            </h4>

            <p className="text-sm text-slate-500 text-right">
              Admin
            </p>
          </div>

          <ChevronDown size={18} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;