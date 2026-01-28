import { motion } from 'motion/react';
import { FiArrowUpRight } from 'react-icons/fi';
import { AnimatedSection } from '~/components/animations/AnimatedSection';
import Container from '~/components/ui/Container';
import Button from '~/components/ui/Button';

const serviceCards = [
  {
    number: '01.',
    title: 'Corporate Office Solutions',
    description: 'Complete furniture packages for modern workspaces designed to enhance productivity and reflect your company\'s brand identity.',
    background: 'solid',
  },
  {
    number: '02.',
    title: 'Residential Interior Design',
    description: 'Home décor and improvement services that transform your living spaces into beautiful, functional environments tailored to your style.',
    background: 'image',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
  },
  {
    number: '03.',
    title: 'Premium Procurement & Installation',
    description: 'Professional sourcing and setup services ensuring quality materials and flawless installation from start to finish.',
    background: 'image',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80',
  },
  {
    number: '04.',
    title: 'Flooring Excellence',
    description: 'Quality carpet and tile supply with expert fitting services for homes and offices across Sierra Leone.',
    background: 'image',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
  },
  {
    number: '05.',
    title: 'Window Treatment Specialists',
    description: 'Custom curtains and blinds installation to enhance privacy, style, and light control in any space.',
    background: 'solid',
  },
  {
    number: '06.',
    title: 'Interior Transformation',
    description: 'Complete decoration upgrades and redesigns that breathe new life into your existing spaces.',
    background: 'image',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
  },
  {
    number: '07.',
    title: 'Turnkey Furnishing Projects',
    description: 'End-to-end furnishing solutions managing every aspect from design conception to final installation.',
    background: 'image',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80',
  },
  {
    number: '08.',
    title: 'IT & Office Equipment',
    description: 'Quality technology and workspace tools to equip your office with modern, efficient solutions.',
    background: 'image',
    image: 'https://images.unsplash.com/photo-1497215842964-222b430dc094?w=800&q=80',
  },
  {
    number: '09.',
    title: 'Office Supplies & Stationery',
    description: 'Comprehensive stationery solutions to keep your business operations running smoothly and professionally.',
    background: 'solid',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900 relative">
      {/* Top border separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-200 dark:via-slate-700 to-transparent" />
      <Container>
        {/* 3-column grid with description first, then services in row order */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* First cell - Services Description */}
          <AnimatedSection>
            <div className="space-y-6 flex flex-col justify-center h-full">
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                OUR SERVICES
              </p>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                Interior design solutions tailored to your space.
              </h2>
            </div>
          </AnimatedSection>

          {/* Service Cards - Fill remaining cells in row order */}
          {serviceCards.map((card, index) => (
            <AnimatedSection key={index} delay={0.1 * (index + 1)}>
              <motion.div
                initial={false}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className={`relative rounded-2xl overflow-hidden shadow-lg aspect-4/3 h-full ${
                  card.background === 'image'
                    ? ''
                    : 'bg-linear-to-br from-slate-800 to-slate-900 dark:from-slate-700 dark:to-slate-800'
                }`}
              >
                {/* Image Background */}
                {card.background === 'image' && (
                  <>
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent" />
                  </>
                )}

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-medium text-white/70">
                      {card.number}
                    </span>
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 45 }}
                      transition={{ duration: 0.2 }}
                      className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer"
                    >
                      <FiArrowUpRight size={18} />
                    </motion.div>
                  </div>

                  <div>
                    <h3 className="text-xl md:text-2xl font-semibold mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-white/80 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}
