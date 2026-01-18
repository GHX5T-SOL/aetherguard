'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Code, Book, Zap, Terminal, GitBranch, Settings } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { HolographicPanel } from '@/components/effects/HolographicPanel';
import { LiquidGlass } from '@/components/effects/LiquidGlass';
import { NeonGlow } from '@/components/effects/NeonGlow';
import { ParticleNetwork } from '@/components/backgrounds/ParticleNetwork';
import Link from 'next/link';

export default function DevelopersPage() {
  return (
    <div className="relative min-h-screen">
      <ParticleNetwork />
      <Navbar />
      
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-32">
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-6"
          >
            <h1 className="font-heading text-5xl md:text-7xl font-bold">
              <NeonGlow color="secondary" intensity="high">
                For Developers
              </NeonGlow>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--foreground-muted)] max-w-3xl mx-auto">
              Integrate security into your development workflow
            </p>
          </motion.div>
        </Container>
      </section>

      <section className="relative py-20">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Code,
                title: 'API Documentation',
                description: 'Comprehensive API reference with code examples',
                link: '/docs/api',
              },
              {
                icon: GitBranch,
                title: 'CI/CD Integration',
                description: 'Automated scanning in your deployment pipeline',
                link: '/docs/ci-cd',
              },
              {
                icon: Settings,
                title: 'IDE Plugins',
                description: 'Real-time vulnerability detection as you code',
                link: '/docs/plugins',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <HolographicPanel>
                  <Card glass className="h-full">
                    <div className="space-y-4">
                      <item.icon className="w-8 h-8 text-[var(--primary)]" />
                      <h3 className="font-heading text-xl font-bold">{item.title}</h3>
                      <p className="text-[var(--foreground-muted)]">{item.description}</p>
                      <Link href={item.link}>
                        <Button variant="ghost" size="sm">
                          Learn More →
                        </Button>
                      </Link>
                    </div>
                  </Card>
                </HolographicPanel>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <LiquidGlass className="p-8">
              <h2 className="font-heading text-3xl font-bold mb-6">Quick Start</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-subheading font-semibold mb-3">1. Install CLI Tool</h3>
                  <div className="bg-[var(--surface)] p-4 rounded-lg font-mono text-sm">
                    <code className="text-[var(--primary)]">npm install -g @aetherguard/cli</code>
                  </div>
                </div>
                <div>
                  <h3 className="font-subheading font-semibold mb-3">2. Authenticate</h3>
                  <div className="bg-[var(--surface)] p-4 rounded-lg font-mono text-sm">
                    <code className="text-[var(--primary)]">aetherguard login</code>
                  </div>
                </div>
                <div>
                  <h3 className="font-subheading font-semibold mb-3">3. Scan Your Contract</h3>
                  <div className="bg-[var(--surface)] p-4 rounded-lg font-mono text-sm">
                    <code className="text-[var(--primary)]">aetherguard scan ./contracts</code>
                  </div>
                </div>
              </div>
            </LiquidGlass>
          </motion.div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
