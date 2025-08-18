export interface PillProps {
  title: string;
}
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonRound = "rounded-sm" | "rounded-md" | "rounded-full";

export interface ButtonProps {
  title: string;
  size?: ButtonSize;
  rounded?: ButtonRound;
  className?: string;
  onClick?: () => void;
}
