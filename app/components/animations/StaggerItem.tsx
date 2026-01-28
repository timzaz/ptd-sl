import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface IStaggerItemProps {
  children: ReactNode;
}

export const StaggerItem = ({ children }: IStaggerItemProps) => (
  <motion.div
    initial={false}
    variants={{
      hidden: { opacity: 1, y: 0 },
      visible: { opacity: 1, y: 0 },
    }}
  >
    {children}
  </motion.div>
);
