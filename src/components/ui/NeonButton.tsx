import { forwardRef, type ButtonHTMLAttributes } from "react";

export type NeonButtonVariant = "primary" | "secondary" | "ghost";

const BASE_STYLES =
  "inline-flex select-none items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-void disabled:pointer-events-none disabled:opacity-50";

const VARIANT_STYLES: Record<NeonButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-fuchsia-500 via-purple-500 to-violet-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.45)] hover:shadow-[0_0_38px_rgba(232,121,249,0.6)] hover:brightness-110 active:scale-[0.97]",
  secondary:
    "border border-purple-400/40 bg-purple-500/10 text-purple-100 backdrop-blur-sm hover:border-fuchsia-300/70 hover:bg-purple-500/20 hover:text-white hover:shadow-[0_0_28px_rgba(192,132,252,0.35)] active:scale-[0.97]",
  ghost: "text-purple-200 hover:bg-purple-500/10 hover:text-white active:scale-[0.97]",
};

export function neonButtonStyles(variant: NeonButtonVariant = "primary"): string {
  return `${BASE_STYLES} ${VARIANT_STYLES[variant]}`;
}

export interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: NeonButtonVariant;
}

export const NeonButton = forwardRef<HTMLButtonElement, NeonButtonProps>(
  ({ variant = "primary", className = "", type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={`${neonButtonStyles(variant)} ${className}`}
      {...props}
    />
  ),
);

NeonButton.displayName = "NeonButton";
