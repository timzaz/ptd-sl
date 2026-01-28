import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface IFadeInUpProps {
  children: ReactNode;
  delay?: number;
}

export const FadeInUp = ({ children, delay = 0 }: IFadeInUpProps) => (
  <motion.div
    initial={false}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    className="motion-fade-in"
  >
    {children}
  </motion.div>
);
