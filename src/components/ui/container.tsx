import * as React from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("w-full max-w-[1440px] mx-auto px-6 md:px-16 lg:px-24", className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Container.displayName = "Container";
