import type { ElementType, HTMLAttributes, ReactNode } from "react";

type ContainerProps<T extends ElementType = "div"> = {
  as?: T;
  children: ReactNode;
  className?: string;
} & Omit<HTMLAttributes<HTMLElement>, "as" | "children" | "className">;

export function Container({
  as,
  children,
  className = "",
  ...props
}: ContainerProps) {
  const Component = as ?? "div";

  return (
    <Component
      className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
}
