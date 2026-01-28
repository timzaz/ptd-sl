import { motion } from 'motion/react';
import { FiMail, FiPhone } from 'react-icons/fi';
import { AnimatedSection } from '~/components/animations/AnimatedSection';
import Container from '~/components/ui/Container';
import SectionHeading from '~/components/ui/SectionHeading';

export default function Contact() {

  return (
    <section id="contact" className="py-16 md:py-24 bg-slate-800 dark:bg-slate-900">
      <Container>
        <AnimatedSection>
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-purple-400 dark:text-purple-300 uppercase tracking-widest mb-4">
              GET IN TOUCH
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Get in touch
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-12">
          {/* Map - Takes 3 columns */}
          <div className="lg:col-span-3">
          <AnimatedSection delay={0.2}>
            <div className="relative h-[400px] md:h-[500px] rounded-xl overflow-hidden shadow-2xl lg:col-span-3">
              <iframe
                width="100%"
                height="100%"
                frameBorder="0"
                scrolling="no"
                marginHeight={0}
                marginWidth={0}
                src="https://www.openstreetmap.org/export/embed.html?bbox=-13.2400%2C8.4800%2C-13.2300%2C8.4900&layer=mapnik&marker=8.4844,-13.2344"
                className="w-full h-full"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute top-4 left-4 z-10">
                <a
                  href="https://www.openstreetmap.org/?mlat=8.4844&mlon=-13.2344&zoom=15"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-slate-800 text-white rounded-lg shadow-lg hover:bg-slate-700 transition-colors text-sm font-medium"
                >
                  View larger map
                </a>
              </div>
            </div>
          </AnimatedSection>
          </div>

          {/* Contact Information Panel - Takes 2 columns */}
          <div className="lg:col-span-2 h-full">
            <AnimatedSection delay={0.4}>
              <div className="bg-linear-to-br from-purple-600 via-purple-500 to-orange-600 dark:from-purple-700 dark:via-purple-600 dark:to-orange-700 rounded-xl p-8 md:p-10 text-white h-full flex flex-col shadow-2xl lg:col-span-2">
                <div className="row">
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">
                    Our Office
                  </h3>
                  <p className="text-lg text-white/90">
                    Campbell Street<br />
                    Freetown, Sierra Leone
                  </p>
                </div>

                <div className="mt-auto pt-8">
                  <h4 className="text-xl font-semibold mb-4">
                    Our contact
                  </h4>
                  <ul className="space-y-4">
                    <li className="flex items-center gap-3">
                      <FiPhone className="shrink-0" size={20} />
                      <a 
                        href="tel:+232-XX-XXX-XXXX" 
                        className="text-white/90 hover:text-white transition-colors"
                      >
                        +232-XX-XXX-XXXX
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <FiMail className="hrink-0" size={20} />
                      <a 
                        href="mailto:info@perfecttouchdecor.sl" 
                        className="text-white/90 hover:text-white transition-colors"
                      >
                        info@perfecttouchdecor.sl
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </Container>
    </section>
  );
}
