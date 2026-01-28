import { motion } from 'motion/react';
import { FiEdit, FiAward, FiSearch, FiLayers } from 'react-icons/fi';
import { AnimatedSection } from '~/components/animations/AnimatedSection';
import Container from '~/components/ui/Container';
import Button from '~/components/ui/Button';

const features = [
  {
    icon: FiEdit,
    title: 'Tailored Design',
    description: 'Custom solutions designed specifically for your space and needs.',
  },
  {
    icon: FiAward,
    title: 'Functional Aesthetics',
    description: 'Beautiful designs that combine style with practical functionality.',
  },
  {
    icon: FiSearch,
    title: 'Proven Expertise',
    description: 'Years of experience delivering exceptional interior design solutions.',
  },
  {
    icon: FiLayers,
    title: 'Seamless Process',
    description: 'Smooth project management from concept to completion.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-16 md:py-24 bg-slate-900 dark:bg-slate-950">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image */}
          <AnimatedSection delay={0.2}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80"
                alt="Modern interior design"
                className="w-full h-full object-cover aspect-4/5"
              />
            </div>
          </AnimatedSection>

          {/* Right Side - Content */}
          <AnimatedSection delay={0.4}>
            <div className="space-y-8 text-white">
              {/* Small Heading */}
              <p className="text-sm font-semibold text-white/70 uppercase tracking-widest">
                WHY CHOOSE US
              </p>

              {/* Main Heading */}
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
                Thoughtful design solutions crafted with clarity, purpose, and attention to detail.
              </h2>

              {/* Description */}
              <p className="text-lg text-white/80 leading-relaxed">
                We combine expertise, quality materials, and personalized service to create interiors that reflect your unique style and needs. Our commitment to excellence ensures every project exceeds expectations.
              </p>

              {/* Features List */}
              <div className="space-y-6 pt-4">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={false}
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-start gap-4"
                    >
                      <div className="shrink-0 w-12 h-12 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center">
                        <Icon size={24} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-1">
                          {feature.title}
                        </h3>
                        <p className="text-white/70 text-sm">
                          {feature.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Call to Action Button */}
              <div className="pt-4">
                <Button href="#contact" variant="secondary" size="lg">
                  Learn More
                </Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
