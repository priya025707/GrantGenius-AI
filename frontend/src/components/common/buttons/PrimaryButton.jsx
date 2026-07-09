export default function PrimaryButton({
  children,
  onClick,
  type = "button",
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        px-6
        py-3
        rounded-xl
        bg-blue-600
        hover:bg-blue-700
        text-white
        font-semibold
        transition-all
        duration-300
        hover:scale-105
        shadow-lg
        ${className}
      `}
    >
      {children}
    </button>
  );
}