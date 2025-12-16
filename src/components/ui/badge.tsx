import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
        success: "border-transparent bg-success text-success-foreground",
        warning: "border-transparent bg-warning text-warning-foreground",
        info: "border-transparent bg-info text-info-foreground",
        // Kaizen status badges
        new: "border-transparent bg-status-new/20 text-status-new",
        review: "border-transparent bg-status-review/20 text-status-review",
        approved: "border-transparent bg-status-approved/20 text-status-approved",
        progress: "border-transparent bg-status-progress/20 text-status-progress",
        in_progress: "border-transparent bg-status-progress/20 text-status-progress",
        under_review: "border-transparent bg-status-review/20 text-status-review",
        implemented: "border-transparent bg-status-implemented/20 text-status-implemented",
        verified: "border-transparent bg-status-verified/20 text-status-verified",
        standardized: "border-transparent bg-status-standardized/20 text-status-standardized",
        closed: "border-transparent bg-status-closed/20 text-status-closed",
        // Category badges
        quality: "border-transparent bg-category-quality/20 text-category-quality",
        downtime: "border-transparent bg-category-downtime/20 text-category-downtime",
        delay: "border-transparent bg-category-downtime/20 text-category-downtime",
        safety: "border-transparent bg-category-safety/20 text-category-safety",
        cost: "border-transparent bg-category-cost/20 text-category-cost",
        energy: "border-transparent bg-category-energy/20 text-category-energy",
        // Priority badges
        low: "border-transparent bg-muted text-muted-foreground",
        medium: "border-transparent bg-info/20 text-info",
        high: "border-transparent bg-warning/20 text-warning",
        critical: "border-transparent bg-destructive/20 text-destructive",
        // Type badges
        flow: "border-transparent bg-primary/20 text-primary",
        process: "border-transparent bg-secondary text-secondary-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
