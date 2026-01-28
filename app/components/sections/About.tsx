import { motion } from 'motion/react';
import { AnimatedSection } from '~/components/animations/AnimatedSection';
import Container from '~/components/ui/Container';
import SectionHeading from '~/components/ui/SectionHeading';

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white dark:bg-slate-800 relative">
      {/* Top border separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-200 dark:via-slate-700 to-transparent" />
      <Container>
        <AnimatedSection>
          <SectionHeading
            label="About Us"
            title="Crafting Beautiful Spaces"
            subtitle="We combine expertise, quality materials, and personalized service to create interiors that reflect your unique style and needs."
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Gallery */}
          <AnimatedSection delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative rounded-xl overflow-hidden shadow-lg"
              >
                <img
                  src="https://placehold.co/400x500/6B21A8/FFFFFF?text=About+1"
                  alt="Our workspace"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative rounded-xl overflow-hidden shadow-lg mt-8"
              >
                <img
                  src="https://placehold.co/400x500/C2410C/FFFFFF?text=About+2"
                  alt="Our team"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative rounded-xl overflow-hidden shadow-lg"
              >
                <img
                  src="https://placehold.co/400x500/6B21A8/FFFFFF?text=About+3"
                  alt="Our showroom"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative rounded-xl overflow-hidden shadow-lg mt-8"
              >
                <img
                  src="https://placehold.co/400x500/C2410C/FFFFFF?text=About+4"
                  alt="Our craftsmanship"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection delay={0.4}>
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
                Your Trusted Partner in Interior Excellence
              </h3>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                Perfect Touch Decor has been at the forefront of furniture and interior design in Sierra Leone, 
                delivering exceptional solutions for homes, offices, and commercial spaces. Our commitment 
                to quality, attention to detail, and customer satisfaction sets us apart.
              </p>
              
              {/* Mission & Vision */}
              <div className="mt-8 space-y-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                <div>
                  <h4 className="text-xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                    Our Mission
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    To provide quality and excellent services, as well as managing projects from inception to completion, 
                    at affordable charges while we deliver to customer's expectation.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-orange-600 dark:text-orange-400 mb-2">
                    Our Vision
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    To be the largest and leading furniture / decorations provider to businesses and homes in Sierra Leone.
                  </p>
                </div>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-6">
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                    50+
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Projects Completed
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-orange-600 dark:text-orange-400 mb-2">
                    8+
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Years Experience
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                    100%
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Client Satisfaction
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
