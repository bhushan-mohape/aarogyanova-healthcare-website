import { useCountUp } from "../../hooks/useCountUp";
import { cn } from "../../utils/cn";

export function Counter({
  target,
  suffix = "",
  prefix = "",
  className,
}: {
  target: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}) {
  const { ref, value } = useCountUp(target);
  return (
    <div ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {value.toLocaleString("en-IN")}
      {suffix}
    </div>
  );
}
