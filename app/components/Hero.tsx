"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Particles from "@/components/backgrounds/Particles/Particles";
import { Button } from "@/components/ui/button";

const ease = [0.22, 1, 0.36, 1] as const;

const Hero = () => {
  const { theme, resolvedTheme } = useTheme();

  const effectiveTheme = resolvedTheme ?? theme ?? "light";
  const isDark = effectiveTheme === "dark";

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
      {/* Particles Background */}
      <div className="pointer-events-auto absolute inset-0 z-0">
        <Particles
          particleColors={isDark ? ["#ffffff", "#ffffff"] : ["#cbd5e1", "#94a3b8"]}
          particleCount={isDark ? 500 : 760}
          particleSpread={10}
          speed={0.42}
          particleBaseSize={100}
          moveParticlesOnHover={true}
          alphaParticles={!isDark}
          disableRotation={false}
        />
      </div>

      {/* Hero Content */}
      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-3xl px-6 pb-12 pt-20 text-center">
        <div className="pointer-events-auto">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease }}
            className="font-mono text-xs font-medium uppercase tracking-[0.26em] text-emerald-600 dark:text-emerald-400"
          >
            Full-Stack Developer
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease }}
            className="mt-4 font-display font-semibold leading-[1.04] tracking-[-0.03em] text-gray-900 dark:text-white"
            style={{ fontSize: "clamp(2.85rem, 7vw, 5rem)" }}
          >
            Natnael Samuel
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease }}
            className="mx-auto mt-6 max-w-xl text-balance text-base leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg"
          >
            Designing and building{" "}
            <span className="text-emerald-gradient font-medium">
              modern web applications
            </span>{" "}
            with clean interfaces, thoughtful interactions, and reliable
            end-to-end architecture.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease }}
            className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
          >
            <Button
              asChild
              size="lg"
              className="group h-11 rounded-full bg-emerald-gradient px-7 text-sm font-medium text-white shadow-emerald transition-all duration-300 hover-emerald font-display"
            >
              <Link href="/projects">
                View my work
                <ArrowRight className="ml-1.5 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-11 rounded-full border-gray-300/90 bg-white/80 px-7 text-sm font-medium text-gray-800 backdrop-blur-sm transition-all duration-300 hover:border-gray-400 hover:bg-white dark:border-gray-700 dark:bg-gray-900/50 dark:text-gray-200 dark:hover:border-gray-500 dark:hover:bg-gray-800/80 font-display"
            >
              <Link href="/contact">Get in touch</Link>
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.34, ease }}
            className="mt-12 font-mono text-xs tracking-wide text-gray-400 dark:text-gray-500"
          >
            Addis Ababa, Ethiopia &middot; Open to collaborations
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
