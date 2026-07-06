function AnnouncementCard({
  icon,
  title,
  description,
  bgColor,
}) {
  return (
    <div
      className={`${bgColor} rounded-[20px] p-5`}
    >
      <div className="mb-3">
        {icon}
      </div>

      <h3 className="font-semibold text-slate-800 mb-2">
        {title}
      </h3>

      <p className="text-sm text-slate-600 leading-6">
        {description}
      </p>
    </div>
  );
}

export default AnnouncementCard;