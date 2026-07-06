import { ChevronRight } from "lucide-react";

function NewOrderCategoryCard({
  title,
  image,
  bgColor,
  textColor,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className={`
        ${bgColor}
        rounded-[28px]
        p-8
        text-left
        w-full
        h-[280px]
        transition-all
        duration-300
        hover:scale-[1.02]
        hover:shadow-lg
      `}
    >
      <img
        src={image}
        alt={title}
        className="
          w-full
          h-[140px]
          object-contain
          mb-8
        "
      />

      <div className="flex items-end justify-between">
        <h3
          className={`
            ${textColor}
            text-[22px]
            font-bold
            leading-8
            max-w-[220px]
          `}
        >
          {title}
        </h3>

        <ChevronRight
          size={36}
          strokeWidth={2.5}
          className={textColor}
        />
      </div>
    </button>
  );
}

export default NewOrderCategoryCard;