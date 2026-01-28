import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { ReactNode } from 'react';

interface IAnimatedSectionProps {
  children: ReactNode;
  delay?: number;
}

export const AnimatedSection = ({ children, delay = 0 }: IAnimatedSectionProps) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.05,
    rootMargin: '0px',
  });
  
  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
      className="h-full"
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
};
