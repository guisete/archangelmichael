
'use client';

import { motion, type MotionProps } from 'framer-motion';
import { Button, type ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Slot } from '@radix-ui/react-slot';
import React from 'react';

// Combine ButtonProps and MotionProps, but allow 'as' from MotionProps
interface AnimatedButtonProps extends Omit<ButtonProps, 'as'>, Omit<MotionProps, 'children'> {
    as?: React.ElementType | string;
    asChild?: boolean;
}


const AnimatedButton = React.forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  ({ as, asChild, className, children, ...props }, ref) => {
    // Determine the component to render. 'as' prop takes precedence for polymorphism.
    // If asChild is true, use Slot. Otherwise, use the provided 'as' or fallback to Button.
    const Comp = asChild ? motion(Slot) : motion(as || Button);
    
    return (
      <Comp
        ref={ref}
        className={cn(className)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);

AnimatedButton.displayName = 'AnimatedButton';

export { AnimatedButton };
