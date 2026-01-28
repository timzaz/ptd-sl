import { motion } from 'motion/react';
import { FiFacebook, FiTwitter, FiYoutube } from 'react-icons/fi';
import { AnimatedSection } from '~/components/animations/AnimatedSection';
import Button from '~/components/ui/Button';

export default function CallToAction() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80"
          alt="Modern interior with chair and plants"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-white/60 via-white/30 to-transparent" />
      </div>

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <AnimatedSection>
            <motion.div
              initial={false}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white dark:bg-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl"
            >
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-6">
                GET STARTED
              </p>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-8 leading-tight">
                Let's bring your <em className="italic font-serif">interior</em> vision to life.
              </h2>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
                <Button
                  href="#contact"
                  variant="secondary"
                  size="lg"
                >
                  Get In Touch
                </Button>

                <div className="flex items-center gap-4">
                  <span className="text-slate-600 dark:text-slate-400 font-medium">
                    Follow Us:
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-lg bg-slate-800 dark:bg-slate-700 text-white flex items-center justify-center hover:bg-purple-600 dark:hover:bg-purple-600 transition-colors"
                      aria-label="Facebook"
                    >
                      <FiFacebook size={20} />
                    </a>
                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-lg bg-slate-800 dark:bg-slate-700 text-white flex items-center justify-center hover:bg-purple-600 dark:hover:bg-purple-600 transition-colors"
                      aria-label="Twitter"
                    >
                      <FiTwitter size={20} />
                    </a>
                    <a
                      href="https://youtube.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-lg bg-slate-800 dark:bg-slate-700 text-white flex items-center justify-center hover:bg-purple-600 dark:hover:bg-purple-600 transition-colors"
                      aria-label="YouTube"
                    >
                      <FiYoutube size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
