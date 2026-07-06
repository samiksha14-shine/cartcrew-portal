import { Search, Download } from "lucide-react";

function FilterBar({
  searchTerm,
  setSearchTerm,
  entries,
  setEntries,
  onExport,
}) {
  return (
    <div
      className="
        bg-white
        rounded-[32px]
        p-8
        border
        border-slate-100
        shadow-[0_4px_20px_rgba(0,0,0,0.03)]
      "
    >
      <div className="grid grid-cols-[auto_1fr_auto] gap-5 items-center">

        {/* Show Entries */}

        <div className="flex items-center gap-3">

          <span className="text-slate-500 font-medium">
            Show
          </span>

          <select
            value={entries}
            onChange={(e) =>
              setEntries(Number(e.target.value))
            }
            className="
                h-[56px]
              py-4
              rounded-2xl
              border
              border-slate-200
              outline-none
              font-medium
            "
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>

        </div>

        {/* Search */}

        <div className="relative flex-1">

          <Search
            size={20}
            className="
              absolute
              left-5
              top-1/2
              -translate-y-1/2
              text-slate-400
            "
          />

          <input
            type="text"
            placeholder="Search orders..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
            className="
              w-full
              pl-14
              pr-4
              py-4
              rounded-2xl
              border
              border-slate-200
              outline-none
            "
          />

        </div>

        {/* Export */}

        <button
         onClick={onExport}
          className="
            flex
            items-center
            gap-2
            px-5
            py-4
            rounded-2xl
            border
            border-[#F28A24]
            text-[#F28A24]
            font-semibold
            hover:bg-[#FFF8EF]
            transition
          "
        >
          <Download size={18} />
          Export Excel
        </button>

      </div>
    </div>
  );
}

export default FilterBar;