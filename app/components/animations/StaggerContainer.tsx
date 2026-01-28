import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface IStaggerContainerProps {
  children: ReactNode;
}

export const StaggerContainer = ({ children }: IStaggerContainerProps) => (
  <motion.div
    initial={false}
    animate="visible"
    variants={{
      visible: {
        transition: {
          staggerChildren: 0.15,
        },
      },
    }}
  >
    {children}
  </motion.div>
);
