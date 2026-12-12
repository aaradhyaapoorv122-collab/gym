import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const centered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      <div
        className={`inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.26em] text-[#FF6A22] ${
          centered ? 'justify-center' : ''
        }`}
      >
        <span className="h-[1px] w-6 bg-[#FF6A22]" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display-vault mt-3 text-4xl font-bold uppercase leading-[0.95] tracking-[0.03em] text-white sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#BFC5CC]/80 sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
