
'use client';

import { motion, type MotionProps } from 'framer-motion';
import { Button, type ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Slot } from '@radix-ui/react-slot';
import React from 'react';

interface AnimatedButtonProps extends ButtonProps, Omit<MotionProps, 'as'> {}

const AnimatedButton = React.forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  ({ asChild = false, className, children, ...props }, ref) => {
    const Comp = asChild ? motion(Slot) : motion(Button);
    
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
