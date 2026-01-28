import { motion } from 'motion/react';
import { FadeInUp } from '~/components/animations/FadeInUp';
import Button from '~/components/ui/Button';
import Container from '~/components/ui/Container';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1505691723518-36a5ac3be353?w=1600&auto=format&fit=crop&q=80"
          alt="Elegant modern living room interior design"
          className="h-full w-full object-cover"
        />
        {/* Minimal overlay only for text readability - very subtle */}
        <div className="absolute inset-0 bg-white/5 dark:bg-slate-950/20" />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20 md:py-32">
          {/* Left Content */}
          <FadeInUp delay={0.2}>
            <div>
              <motion.p
                initial={false}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-sm font-bold text-purple-900 uppercase tracking-wide mb-4"
              >
                Premier Furniture & Interior Design
              </motion.p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                Transform Your Space Into
                <span className="block text-orange-800 font-bold">
                  Something Extraordinary
                </span>
              </h1>
              <p className="text-lg md:text-xl text-slate-800 dark:text-slate-100 mb-8 leading-relaxed drop-shadow-md [text-shadow:0_1px_4px_rgba(0,0,0,0.2)] dark:[text-shadow:0_1px_4px_rgba(0,0,0,0.4)]">
                Leading provider of quality furniture and interior design services in Sierra Leone. 
                From office solutions to home décor, we bring your vision to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button href="#contact" variant="primary" size="lg">
                  Get Started
                </Button>
                <Button href="#portfolio" variant="outline" size="lg">
                  View Our Work
                </Button>
              </div>
            </div>
          </FadeInUp>

          {/* Right Image/Visual */}
          <FadeInUp delay={0.4}>
            <motion.div
              initial={false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="relative z-10"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://placehold.co/800x600/6B21A8/FFFFFF?text=Perfect+Touch+Interior"
                  alt="Modern interior design"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/50 to-transparent" />
              </div>
              {/* Floating Decorative Elements */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 w-24 h-24 bg-purple-600 rounded-full opacity-20 blur-xl"
              />
              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -left-6 w-32 h-32 bg-orange-600 rounded-full opacity-20 blur-xl"
              />
            </motion.div>
          </FadeInUp>
        </div>
      </Container>

      {/* Scroll Indicator */}
      {/* <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <div className="w-6 h-10 border-2 border-purple-600 dark:border-purple-400 rounded-full flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 bg-purple-600 dark:bg-purple-400 rounded-full"
          />
        </div>
      </motion.div> */}
    </section>
  );
}
