function QuickActionCard({
  title,
  icon,
}) {
  return (
    <button
      className="
      bg-white
      rounded-[20px]
      p-4
      border
      border-slate-100
      hover:shadow-md
      transition-all
      flex
      flex-col
      items-center
      justify-center
      gap-3
      min-h-[120px]
    "
    >
      {icon}

      <span
        className="
        text-sm
        font-medium
        text-center
        text-slate-800
      "
      >
        {title}
      </span>
    </button>
  );
}

export default QuickActionCard;