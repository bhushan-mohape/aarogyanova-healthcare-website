import { forwardRef } from "react";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-teal-500 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap";

const variants = {
  primary:
    "bg-gradient-to-r from-blue-600 via-blue-500 to-teal-500 text-white shadow-[0_14px_36px_-10px_rgba(22,76,143,0.55)] hover:shadow-[0_20px_46px_-10px_rgba(13,159,147,0.55)] hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "bg-white text-navy-900 border border-navy-900/12 shadow-sm hover:border-teal-500/40 hover:-translate-y-0.5 hover:shadow-md",
  outline:
    "border border-white/30 text-white hover:bg-white/10 hover:-translate-y-0.5",
  ghost: "text-navy-900 hover:bg-navy-900/5",
  dark: "bg-navy-900 text-white hover:bg-navy-800 hover:-translate-y-0.5 shadow-lg",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm sm:text-base",
  lg: "px-8 py-4 text-base sm:text-lg",
};

interface CommonProps {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  className?: string;
  children?: ReactNode;
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button" };
type AnchorProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { as: "a" };

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps | AnchorProps>(
  ({ variant = "primary", size = "md", icon, iconPosition = "right", className, children, as, ...props }, ref) => {
    const classes = cn(base, variants[variant], sizes[size], className);
    const content = (
      <>
        {icon && iconPosition === "left" && (
          <span className="transition-transform duration-300 group-hover:-translate-x-0.5">{icon}</span>
        )}
        <span>{children}</span>
        {icon && iconPosition === "right" && (
          <span className="transition-transform duration-300 group-hover:translate-x-1">{icon}</span>
        )}
      </>
    );

    if (as === "a") {
      return (
        <a ref={ref as never} className={classes} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
          {content}
        </a>
      );
    }

    return (
      <button ref={ref as never} className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
        {content}
      </button>
    );
  }
);
Button.displayName = "Button";
