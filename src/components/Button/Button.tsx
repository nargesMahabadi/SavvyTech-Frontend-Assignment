import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger";
  disabled?: boolean;
  size?: "sm" | "md" | "lg" | "auto";
};

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "auto",
  disabled,
  className = "",
  ...props
}) => {
  const variantClasses = {
    primary:
      "bg-cyan-700 hover:bg-cyan-800 dark:bg-cyan-600 dark:hover:bg-cyan-700 text-white",
    secondary:
      "bg-neutral-200 hover:bg-neutral-300 text-neutral-600 dark:bg-neutral-800 dark:hover:bg-neutral-900 dark:text-neutral-200",
    danger:
      "bg-rose-200 hover:bg-rose-300 text-neutral-600 dark:bg-rose-900 dark:hover:bg-rose-950 dark:text-neutral-200",
  };
  const disabledClasses = disabled ? "opacity-50 cursor-not-allowed" : "";
  const sizeClasses = {
    sm: "text-sm px-3 py-1 min-w-16",
    md: "text-base px-4 py-2 min-w-20",
    lg: "text-lg px-5 py-2 min-w-28",
    auto: "p-2 w-auto",
  };
  return (
    <button
      className={`rounded-lg min-w- cursor-pointer ${sizeClasses[size]} ${variantClasses[variant]} ${disabledClasses} ${className}`}
      disabled={disabled}
      {...props}
    />
  );
};
