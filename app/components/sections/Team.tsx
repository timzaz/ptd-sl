import { motion } from 'motion/react';
import { FiLinkedin, FiMail } from 'react-icons/fi';
import { AnimatedSection } from '~/components/animations/AnimatedSection';
import { StaggerContainer } from '~/components/animations/StaggerContainer';
import { StaggerItem } from '~/components/animations/StaggerItem';
import Container from '~/components/ui/Container';
import SectionHeading from '~/components/ui/SectionHeading';
import { teamMembers, ITeamMember } from '~/utils/constants';

interface ITeamCardProps {
  member: ITeamMember;
  index: number;
}

function TeamCard({ member, index }: ITeamCardProps) {
  return (
    <motion.div
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
    >
      <div className="relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
        {/* Image Container */}
        <div className="relative h-80 overflow-hidden">
          <img
            src={member.photo}
            alt={`${member.name}, ${member.role}`}
            className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Social Links (appear on hover) */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
            {member.social?.linkedin && (
              <motion.a
                href={member.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full bg-white/90 dark:bg-slate-700/90 flex items-center justify-center hover:bg-purple-600 hover:text-white transition-colors text-slate-700 dark:text-slate-300"
                aria-label={`Connect with ${member.name} on LinkedIn`}
              >
                <FiLinkedin size={18} aria-hidden="true" />
              </motion.a>
            )}
            {member.social?.email && (
              <motion.a
                href={`mailto:${member.social.email}`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full bg-white/90 dark:bg-slate-700/90 flex items-center justify-center hover:bg-purple-600 hover:text-white transition-colors text-slate-700 dark:text-slate-300"
                aria-label={`Email ${member.name}`}
              >
                <FiMail size={18} aria-hidden="true" />
              </motion.a>
            )}
          </div>
        </div>
        
        {/* Content Container */}
        <div className="p-6">
          {/* Name */}
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            {member.name}
          </h3>
          
          {/* Role */}
          <p className="text-purple-600 dark:text-purple-400 font-semibold mb-3">
            {member.role}
          </p>
          
          {/* Bio/Description */}
          {member.bio && (
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              {member.bio}
            </p>
          )}
          
          {/* Specialty Badge */}
          {member.specialty && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-purple-600 dark:bg-purple-400" />
              {member.specialty}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Team() {
  return (
    <section id="team" className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900 relative">
      {/* Top border separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-200 dark:via-slate-700 to-transparent" />
      <Container>
        <AnimatedSection>
          <SectionHeading
            label="Our Team"
            title="Meet The Professionals"
            subtitle="Dedicated professionals committed to transforming your space into something extraordinary"
          />
        </AnimatedSection>

        <StaggerContainer>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-4xl mx-auto">
            {teamMembers.map((member, index) => (
              <StaggerItem key={index}>
                <TeamCard member={member} index={index} />
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>
      </Container>
    </section>
  );
}
