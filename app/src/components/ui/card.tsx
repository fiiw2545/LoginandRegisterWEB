import * as React from "react";
import { cn } from "@/lib/utils";

type BaseProps = {
  children: React.ReactNode;
  className?: string;
};

export function Card({ children, className }: BaseProps) {
  return (
    <div
      className={cn(
        "rounded-xl border bg-card text-card-foreground shadow-sm",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: BaseProps) {
  return (
    <div className={cn("flex flex-col space-y-1.5 p-6", className)}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className }: BaseProps) {
  return (
    <h2
      className={cn(
        "text-xl font-semibold tracking-tight text-card-foreground",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function CardDescription({ children, className }: BaseProps) {
  return (
    <p className={cn("text-sm text-muted-foreground", className)}>{children}</p>
  );
}

export function CardContent({ children, className }: BaseProps) {
  return <div className={cn("px-6", className)}>{children}</div>;
}

export function CardFooter({ children, className }: BaseProps) {
  return (
    <div className={cn("flex items-center p-6 pt-4", className)}>
      {children}
    </div>
  );
}
