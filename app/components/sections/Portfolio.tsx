import { motion } from 'motion/react';
import { FiArrowUpRight } from 'react-icons/fi';
import { AnimatedSection } from '~/components/animations/AnimatedSection';
import Container from '~/components/ui/Container';
import Button from '~/components/ui/Button';

const portfolioItems = [
  {
    number: '01.',
    title: 'Modern Corporate Headquarters',
    description: 'Complete office transformation for a leading financial institution in Freetown, featuring ergonomic workstations, executive suites, and collaborative spaces.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
  },
  {
    number: '02.',
    title: 'Luxury Residential Villa',
    description: 'Full interior design and furnishing project for a high-end residential property, combining modern aesthetics with traditional Sierra Leonean elements.',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
  },
  {
    number: '03.',
    title: 'Boutique Hotel Lobby',
    description: 'Elegant lobby redesign featuring custom furniture, premium flooring, and sophisticated lighting to create a welcoming first impression for guests.',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80',
  },
  {
    number: '04.',
    title: 'Contemporary Family Home',
    description: 'Complete home makeover including living spaces, bedrooms, and dining areas, designed for comfort and functionality for a growing family.',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
  },
  {
    number: '05.',
    title: 'Tech Startup Office',
    description: 'Modern, flexible workspace design for a technology company, featuring open collaboration areas, private meeting rooms, and recreational spaces.',
    image: 'https://images.unsplash.com/photo-1497215842964-222b430dc094?w=800&q=80',
  },
  // {
  //   number: '06.',
  //   title: 'Restaurant Interior Design',
  //   description: 'Complete interior transformation for a fine dining establishment, creating an atmosphere that complements the culinary experience.',
  //   image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
  // },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-16 md:py-24 bg-white dark:bg-slate-800 relative">
      {/* Top border separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-200 dark:via-slate-700 to-transparent" />
      <Container>
        {/* 3-column grid with description first, then portfolio items in row order */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* First cell - Portfolio Description */}
          <AnimatedSection>
            <div className="space-y-6 flex flex-col justify-center h-full">
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                PORTFOLIO
              </p>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                A selection of thoughtfully designed spaces.
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                Explore our completed projects showcasing excellence in interior design and furniture solutions across Sierra Leone.
              </p>
            </div>
          </AnimatedSection>

          {/* Portfolio Items - Fill remaining cells in row order */}
          {portfolioItems.map((item, index) => (
            <AnimatedSection key={index} delay={0.1 * (index + 1)}>
              <motion.div
                initial={false}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-2xl overflow-hidden shadow-lg aspect-4/3 h-full group cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-transparent" />
                
                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-medium text-white/70">
                      {item.number}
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
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/80 leading-relaxed">
                      {item.description}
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
