import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { AnimatedSection } from '~/components/animations/AnimatedSection';
import Button from '~/components/ui/Button';
import Container from '~/components/ui/Container';
import { faqItems } from '~/utils/constants';

interface IFAQItemProps {
  item: { question: string; answer: string };
  isOpen: boolean;
  onToggle: () => void;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-stone-100 dark:bg-slate-900">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - FAQ Items */}
          <div className="lg:h-full">
            <AnimatedSection>
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <FAQItem
                    key={index}
                    item={item}
                    isOpen={openIndex === index}
                    onToggle={() => handleToggle(index)}
                  />
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Right Side - Heading and Image */}
          <AnimatedSection delay={0.2}>
            <div className="flex flex-col h-full">
              <div className="space-y-6 mb-8">
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                  FAQs
                </p>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
                  Frequently Asked Questions
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
                  Still have questions? Feel free to reach out to us.
                </p>
                <div>
                  <Button href="#contact" variant="secondary" size="lg">
                    Learn More
                  </Button>
                </div>
              </div>

              {/* Image */}
              <div className="grow mt-auto">
                <div className="relative rounded-xl overflow-hidden shadow-lg h-64 lg:h-80">
                  <img
                    src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                    alt="Design consultation meeting"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}

function FAQItem({ item, isOpen, onToggle }: IFAQItemProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    const updateHeight = () => {
      if (contentRef.current) {
        const height = contentRef.current.scrollHeight;
        setContentHeight(height);
      }
    };

    // Use requestAnimationFrame to ensure DOM is updated
    requestAnimationFrame(() => {
      updateHeight();
    });

    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, [isOpen, item.answer]);

  return (
    <motion.div
      initial={false}
      className="rounded-xl overflow-hidden bg-linear-to-br from-slate-800 to-slate-900 dark:from-slate-900 dark:to-black"
    >
      <button
        onClick={onToggle}
        className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
        aria-expanded={isOpen}
      >
        <h3 className="text-base md:text-lg font-medium text-white pr-4">
          {item.question}
        </h3>
        {/* <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0"
        >
          {isOpen ? (
            <FiChevronUp className="text-white" size={20} />
          ) : (
            <FiChevronDown className="text-white" size={20} />
          )}
        </motion.div> */}
      </button>
      <motion.div
        animate={{
          height: isOpen ? contentHeight : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        style={{ overflow: 'hidden' }}
      >
        <div
          ref={contentRef}
          className="px-6 pb-5 text-slate-300 leading-relaxed text-sm md:text-base"
        >
          {item.answer}
        </div>
      </motion.div>
    </motion.div>
  );
}
