
import React from "react";
import { cn } from "@/lib/utils";

const Card = React.forwardRef(({ className, variant = "default", hover = true, children, ...props }, ref) => {
  const variants = {
    default: "bg-white border border-gray-200",
    project: "bg-white overflow-hidden",
    testimonial: "bg-gradient-to-br from-violet-50 to-green-50",
    feature: "bg-white border-2 border-transparent hover:border-violet-400",
  };

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-xl shadow-lg transition-all duration-300",
        hover && "hover:shadow-2xl hover:scale-105",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});
Card.displayName = "Card";

const CardHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("p-6", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("text-xl font-bold text-gray-900", className)}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-gray-600 mt-2", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
