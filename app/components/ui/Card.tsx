import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface ICardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = '', hover = true }: ICardProps) {
  const baseClasses = 'bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 transition-all duration-300';
  const hoverClasses = hover ? 'hover:shadow-2xl hover:-translate-y-1' : '';
  const classes = `${baseClasses} ${hoverClasses} ${className}`;
  
  return (
    <motion.div
      whileHover={hover ? { y: -4 } : undefined}
      className={classes}
    >
      {children}
    </motion.div>
  );
}
