import { cn } from "@/lib/cn";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
};

export function Button({ variant = "primary", className, ...props }: Props) {
  return (
    <button
      className={cn(
        "cursor-pointer inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-medium transition",
        "outline-none focus-visible:ring-2 focus-visible:ring-white/20",
        variant === "primary" && "bg-white/10 hover:bg-white/15 border border-white/10",
        variant === "ghost" && "bg-transparent hover:bg-white/5 border border-white/10",
        className
      )}
      {...props}
    />
  );
}