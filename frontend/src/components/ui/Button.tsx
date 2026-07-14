import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        `
        relative
        overflow-hidden
        rounded-full
        bg-cyan-400
        px-8
        py-4
        font-semibold
        text-black
        transition-all
        duration-300

        hover:-translate-y-1
        hover:scale-105
        hover:bg-cyan-300

        active:scale-95

        shadow-[0_0_30px_rgba(34,211,238,.45)]
        `,
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}