function CompletedFilters({
  fromDate,
  setFromDate,
  toDate,
  setToDate,
  department,
  setDepartment,
  employee,
  setEmployee,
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
      <div className="grid grid-cols-4 gap-5">

        {/* From Date */}

        <div>
          <label className="block text-sm font-medium text-slate-500 mb-2">
            From Date
          </label>

          <input
            type="date"
            value={fromDate}
            onChange={(e) =>
              setFromDate(e.target.value)
            }
            className="
              w-full
              h-[56px]
              px-4
              rounded-2xl
              border
              border-slate-200
              outline-none
              focus:border-[#F28A24]
            "
          />
        </div>

        {/* To Date */}

        <div>
          <label className="block text-sm font-medium text-slate-500 mb-2">
            To Date
          </label>

          <input
            type="date"
            value={toDate}
            onChange={(e) =>
              setToDate(e.target.value)
            }
            className="
              w-full
              h-[56px]
              px-4
              rounded-2xl
              border
              border-slate-200
              outline-none
              focus:border-[#F28A24]
            "
          />
        </div>

        {/* Department */}

        <div>
          <label className="block text-sm font-medium text-slate-500 mb-2">
            Department
          </label>

          <select
            value={department}
            onChange={(e) =>
              setDepartment(e.target.value)
            }
            className="
              w-full
              h-[56px]
              px-4
              rounded-2xl
              border
              border-slate-200
              outline-none
              focus:border-[#F28A24]
            "
          >
            <option value="">
              All Departments
            </option>

            <option value="Marketing">
              Marketing
            </option>

            <option value="HR">
              HR
            </option>

            <option value="Accounts">
              Accounts
            </option>

            <option value="Admin">
              Admin
            </option>
          </select>
        </div>

        {/* Employee */}

        <div>
          <label className="block text-sm font-medium text-slate-500 mb-2">
            Employee
          </label>

          <select
            value={employee}
            onChange={(e) =>
              setEmployee(e.target.value)
            }
            className="
              w-full
              h-[56px]
              px-4
              rounded-2xl
              border
              border-slate-200
              outline-none
              focus:border-[#F28A24]
            "
          >
            <option value="">
              All Employees
            </option>

            <option value="Samiksha Shinde">
              Samiksha Shinde
            </option>

            <option value="Tanvi Thakur">
              Tanvi Thakur
            </option>

            <option value="Rohit Sharma">
              Rohit Sharma
            </option>

            <option value="Priya Patil">
              Priya Patil
            </option>
          </select>
        </div>

      </div>
    </div>
  );
}

export default CompletedFilters;