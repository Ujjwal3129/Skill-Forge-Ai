import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface LinkCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  imageUrl?: string;
  href?: string;
}

const LinkCard = React.forwardRef<HTMLDivElement, LinkCardProps>(
  ({ className, title, description, imageUrl, href, onClick, ...props }, ref) => {
    const cardVariants = {
      initial: { scale: 1, y: 0 },
      hover: {
        scale: 1.03,
        y: -5,
        transition: {
          type: 'spring',
          stiffness: 300,
          damping: 15,
        },
      },
    };

    const content = (
      <>
        <div className="z-10 relative h-full flex flex-col justify-end">
          <h3 className="mb-2 font-serif text-2xl font-semibold tracking-tight text-foreground">
            {title}
          </h3>
          <p className="max-w-[90%] text-sm text-muted-foreground">
            {description}
          </p>
        </div>
      </>
    );

    const Element = href ? motion.a : motion.div;

    return (
      <Element
        ref={ref}
        href={href}
        className={cn(
          'group relative flex h-64 w-full flex-col justify-end overflow-hidden cursor-pointer transition-all duration-300',
          'rounded-2xl border border-border/50 bg-card p-6 shadow-md',
          'hover:shadow-[0_0_25px_-5px_var(--tw-shadow-color)] hover:shadow-primary/40 hover:border-primary/50 hover:-translate-y-1',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
          className
        )}
        variants={cardVariants}
        initial="initial"
        whileHover="hover"
        onClick={onClick}
        {...(props as any)}
      >
        {content}
      </Element>
    );
  }
);

LinkCard.displayName = 'LinkCard';

export { LinkCard };
