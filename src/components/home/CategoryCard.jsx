import { ChevronRight } from "lucide-react";

function CategoryCard({
  title,
  image,
  bgColor,
  textColor,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className={`${bgColor}
      rounded-[24px]
      p-4
      text-left
      transition-all
      duration-300
      hover:scale-[1.02]
      hover:shadow-lg
      w-full`}
    >
      <img
        src={image}
        alt={title}
        className="w-full h-[110px] object-contain mb-3"
      />

      <div className="flex items-center justify-between">
        <h3
          className={`font-semibold text-[14px] leading-5 ${textColor}`}
        >
          {title}
        </h3>

        <ChevronRight
          size={18}
          className={textColor}
        />
      </div>
    </button>
  );
}

export default CategoryCard;