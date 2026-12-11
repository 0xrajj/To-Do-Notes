import { motion } from 'motion/react';
import { ArrowRight, Plus, Sparkles, Wand2, X } from 'lucide-react';
import BlurText from '../reactbits/BlurText';
import Magnet from '../reactbits/Magnet';
import Particles from '../reactbits/Particles';

export default function HeroBanner({
  hasNotes,
  theme,
  onOpenAddModal,
  onSeedSamples,
  onDismiss,
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative mb-7 overflow-hidden rounded-3xl border border-black/8 bg-[var(--bg-surface)] px-6 py-8 sm:px-10 sm:py-11 dark:border-white/10"
    >
      {/* Interactive Cursor-Reactive Particles Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-75">
        <Particles
          particleCount={55}
          particleSpread={10}
          speed={0.08}
          particleColors={
            theme === 'dark'
              ? ['#14b8a6', '#5eead4', '#f97316']
              : ['#0d9488', '#14b8a6', '#ea580c']
          }
          moveParticlesOnHover
          particleHoverFactor={1.4}
          alphaParticles
          particleBaseSize={85}
          connections
          connectionDistance={120}
          hoverEffect="repel"
          lightMode={theme !== 'dark'}
        />
      </div>

      {/* Subtle bottom vignette for readable contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[var(--bg-surface)]/92 via-[var(--bg-surface)]/75 to-transparent"
      />

      {hasNotes && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Collapse studio banner"
          title="Hide banner"
          className="cursor-pointer absolute top-4 right-4 z-20 rounded-full border border-black/8 bg-[var(--bg-canvas)]/70 p-1.5 text-[var(--fg-muted)] backdrop-blur-md transition hover:text-[var(--fg-primary)] dark:border-white/10"
        >
          <X size={15} />
        </button>
      )}

      <div className="relative z-10 max-w-2xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-500/25 bg-teal-500/10 px-3 py-1">
          <Sparkles size={13} className="text-teal-600 dark:text-teal-400" />
          <span className="font-mono-label text-[11px] font-medium uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">
            NoteMates Studio • v2.0
          </span>
        </div>

        <h2 className="text-3xl font-medium tracking-tight text-[var(--fg-primary)] sm:text-5xl sm:leading-[1.05]">
          <BlurText
            text="Think clearly."
            delay={70}
            animateBy="words"
            direction="bottom"
            className="inline-block"
          />{' '}
          <span className="font-serif-display italic font-normal text-teal-600 dark:text-teal-400">
            Capture everything.
          </span>
        </h2>

        <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
          A keyboard-first workspace for lecture notes, code snippets, and daily ideas—built with
          fluid motion, tactile cursor physics, and instant offline persistence.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Magnet magnetStrength={2.2} padding={30}>
            <button
              type="button"
              onClick={onOpenAddModal}
              className="cursor-target cursor-pointer inline-flex items-center gap-2 rounded-full bg-[var(--fg-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-canvas)] transition hover:opacity-90 active:scale-97"
            >
              <Plus size={16} />
              <span>Create a Note</span>
              <ArrowRight size={14} />
            </button>
          </Magnet>

          <button
            type="button"
            onClick={onSeedSamples}
            className="cursor-target cursor-pointer inline-flex items-center gap-2 rounded-full border border-black/10 bg-[var(--bg-canvas)]/70 px-4 py-2.5 text-sm font-medium text-[var(--fg-primary)] backdrop-blur-md transition hover:border-teal-500/40 hover:bg-teal-500/10 dark:border-white/12"
          >
            <Wand2 size={15} className="text-teal-500" />
            <span>Load Sample Notes</span>
          </button>
        </div>
      </div>
    </motion.section>
  );
}
