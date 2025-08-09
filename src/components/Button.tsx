import type { ReactElement } from "react";

interface ButtonProps {
  variants: "primary" | "secondary";
  text: string;
  startIcon: ReactElement;
  onClick?: () => void;
  fullWidth?: boolean;
  loading?: boolean;
}

const variantsClasses = {
  primary: "bg-purple-600 text-white ",
  secondary: "bg-purple-200 text-purple-600 ",
};

const defaultStyle = "px-8 py-4 rounded-md flex items-center ";

export function Button({
  variants,
  text,
  startIcon,
  onClick,
  fullWidth,
  loading,
}: ButtonProps) {
  return (
    <button
    disabled={loading}
      onClick={onClick}
      className={
        variantsClasses[variants] +
        defaultStyle +
        `${fullWidth ? "w-full flex justify-center items-center" : ""} ${loading ? " bg-opacity-45 " : " "}`} 
        
    >
      <div className="pr-4"> {startIcon}</div>
      {text}
    </button>
  );
}
