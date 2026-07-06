function ActivityItem({
  icon,
  title,
  time,
}) {
  return (
    <div className="flex items-start gap-4 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
      <div className="shrink-0">
        {icon}
      </div>

      <div>
        <h4 className="text-sm font-medium text-slate-800">
          {title}
        </h4>

        <p className="text-xs text-slate-500 mt-1">
          {time}
        </p>
      </div>
    </div>
  );
}

export default ActivityItem;