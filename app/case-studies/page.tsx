'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, TrendingDown, Users, FileCheck } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { HolographicPanel } from '@/components/effects/HolographicPanel';
import { LiquidGlass } from '@/components/effects/LiquidGlass';
import { NeonGlow } from '@/components/effects/NeonGlow';
import { ParticleNetwork } from '@/components/backgrounds/ParticleNetwork';

export default function CaseStudiesPage() {
  const caseStudies = [
    {
      title: 'Prevented $2.5M Wallet Drain',
      client: 'Consumer Case Study',
      description: 'A user discovered a phishing site attempting to drain wallets. Our scanner detected the threat before any funds were lost.',
      icon: Shield,
      metrics: [
        { label: 'Funds Protected', value: '$2.5M' },
        { label: 'Threats Detected', value: '3' },
        { label: 'Response Time', value: '< 5 min' },
      ],
      color: 'primary',
    },
    {
      title: 'Smart Contract Audit Prevents Exploit',
      client: 'Developer Case Study',
      description: 'Our smart contract auditor found a critical reentrancy vulnerability before deployment, preventing a potential $10M exploit.',
      icon: FileCheck,
      metrics: [
        { label: 'Vulnerabilities Found', value: '12' },
        { label: 'Critical Issues', value: '3' },
        { label: 'Potential Loss Prevented', value: '$10M' },
      ],
      color: 'secondary',
    },
    {
      title: 'Research Uncovers New Attack Vector',
      client: 'Research Case Study',
      description: 'Our research team infiltrated a drainer ring and discovered a new AI-powered attack method, leading to improved detection.',
      icon: TrendingDown,
      metrics: [
        { label: 'Attack Vectors Discovered', value: '5' },
        { label: 'Threat Actors Mapped', value: '23' },
        { label: 'Publications', value: '2' },
      ],
      color: 'accent',
    },
  ];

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
              <NeonGlow color="primary" intensity="high">
                Case Studies
              </NeonGlow>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--foreground-muted)] max-w-3xl mx-auto">
              Real results from our security tools and research
            </p>
          </motion.div>
        </Container>
      </section>

      <section className="relative py-20">
        <Container>
          <div className="space-y-12">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <HolographicPanel>
                  <LiquidGlass className="p-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      <div className="lg:col-span-2">
                        <div className="flex items-center space-x-3 mb-4">
                          <study.icon className={`w-8 h-8 text-[var(--${study.color})]`} />
                          <span className="text-xs px-3 py-1 rounded-full bg-[var(--${study.color})]/10 text-[var(--${study.color})] border border-[var(--${study.color})]/30">
                            {study.client}
                          </span>
                        </div>
                        <h2 className="font-heading text-3xl font-bold mb-4">{study.title}</h2>
                        <p className="text-lg text-[var(--foreground-muted)]">{study.description}</p>
                      </div>
                      <div className="space-y-4">
                        {study.metrics.map((metric) => (
                          <div key={metric.label} className="text-center p-4 rounded-lg bg-[var(--surface)] border border-[var(--primary)]/20">
                            <div className={`font-heading text-3xl font-bold text-[var(--${study.color})] mb-1`}>
                              {metric.value}
                            </div>
                            <div className="text-sm text-[var(--foreground-muted)]">{metric.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </LiquidGlass>
                </HolographicPanel>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
