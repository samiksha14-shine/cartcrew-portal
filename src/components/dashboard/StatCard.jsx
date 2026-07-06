function StatCard({
  count,
  title,
  bgColor,
  textColor,
  footerColor,
}) {
  return (
    <div
      className={`${bgColor} rounded-[24px] overflow-hidden cursor-pointer hover:scale-[1.02] transition`}
    >
      <div className="p-6 h-[128px] flex flex-col">
        <h2 className={`text-5xl font-bold ${textColor}`}>
          {count}
        </h2>

        <p
          className={`mt-2 text-[15px] leading-5 font-semibold ${textColor}`}
        >
          {title}
        </p>
      </div>

      <div
        className={`${footerColor} h-[48px] px-6 flex items-center justify-between`}
      >
        <span
          className={`font-semibold ${textColor}`}
        >
          More Info
        </span>

        <span
          className={`text-xl ${textColor}`}
        >
          →
        </span>
      </div>
    </div>
  );
}

export default StatCard;