interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "danger";
}
export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const base = "py-2 px-4 rounded";
  const styles = {
    primary: "bg-indigo-500 text-white hover:bg-indigo-600",
    outline: "border border-gray-300 hover:bg-gray-100",
    danger: "bg-red-100 border border-red-300 hover:bg-red-200",
  };
  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...props} />
  );
}
