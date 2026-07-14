import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function Card({ children, className }: Props) {
  return (
    <div
      className={cn(
        `
        rounded-[36px]
        border
        border-white/10
        bg-white/[0.06]
        backdrop-blur-2xl
        shadow-[0_0_80px_rgba(34,211,238,.08)]
        transition-all
        duration-500
        hover:shadow-[0_0_120px_rgba(34,211,238,.15)]
        `,
        className
      )}
    >
      {children}
    </div>
  );
}