import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
/**
 * One field treatment shared by every form on the site, so the contact form
 * and the booking form cannot drift apart.
 */
export const fieldClass =
  "h-11 rounded-md border-hairline bg-surface text-[15px] text-foreground placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:ring-0 focus-visible:ring-offset-0";

export const labelClass = "font-mono text-eyebrow uppercase text-muted-foreground";

export const getIconComponent = (
  icons: any,
  iconName: string | undefined,
  className?: string | undefined
) => {
  return iconName && icons[iconName]
    ? icons[iconName]({ className: className || "" })
    : null;
};
