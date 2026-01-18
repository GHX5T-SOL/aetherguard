'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, Target, Rocket } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { HolographicPanel } from '@/components/effects/HolographicPanel';
import { LiquidGlass } from '@/components/effects/LiquidGlass';
import { NeonGlow } from '@/components/effects/NeonGlow';
import { ParticleNetwork } from '@/components/backgrounds/ParticleNetwork';

export default function RoadmapPage() {
  const milestones = [
    {
      period: 'Past Achievements',
      status: 'completed',
      items: [
        'Company founded and core team assembled',
        'MVP of website scanner launched',
        'Basic smart contract auditor developed',
        'First research publication released',
        'Initial training modules created',
      ],
    },
    {
      period: 'Short-term (0-6 months)',
      status: 'in-progress',
      items: [
        'Full launch of consumer website scanner with free trial',
        'Developer smart contract tool with CI/CD integration',
        'AI logic vulnerability detector deployment',
        'Training platform with live fake domains',
        'Research publications on AI threats',
        'Partnership announcements',
      ],
    },
    {
      period: 'Mid-term (6-18 months)',
      status: 'planned',
      items: [
        'Cross-chain support (Ethereum, Solana, Binance Chain)',
        'Enterprise dashboard and SLAs',
        'Mobile app for iOS and Android',
        'Advanced AI agent detection',
        'Threat intelligence feed subscription',
        'Certification program launch',
        'Global training hub expansion',
      ],
    },
    {
      period: 'Long-term (18-36 months)',
      status: 'vision',
      items: [
        'Autonomous defense agents',
        'Decentralized scanner network',
        'Open source threat intelligence platform',
        'Quantum-resistant cryptography research',
        'Global regulatory compliance framework',
        'Industry standard contributions',
      ],
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-[var(--accent)]" />;
      case 'in-progress':
        return <Clock className="w-6 h-6 text-[var(--primary)]" />;
      case 'planned':
        return <Target className="w-6 h-6 text-[var(--secondary)]" />;
      case 'vision':
        return <Rocket className="w-6 h-6 text-[var(--accent)]" />;
      default:
        return null;
    }
  };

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
                Roadmap
              </NeonGlow>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--foreground-muted)] max-w-3xl mx-auto">
              Our journey to make Web3 safer
            </p>
          </motion.div>
        </Container>
      </section>

      <section className="relative py-20">
        <Container>
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.period}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <HolographicPanel>
                  <LiquidGlass className="p-8">
                    <div className="flex items-start space-x-6 mb-6">
                      {getStatusIcon(milestone.status)}
                      <div>
                        <h2 className="font-heading text-3xl font-bold mb-2">{milestone.period}</h2>
                        <span className="text-xs px-3 py-1 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/30 capitalize">
                          {milestone.status.replace('-', ' ')}
                        </span>
                      </div>
                    </div>
                    <ul className="space-y-3">
                      {milestone.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start space-x-3">
                          <div className="w-2 h-2 rounded-full bg-[var(--primary)] mt-2 flex-shrink-0" />
                          <span className="text-[var(--foreground-muted)]">{item}</span>
                        </li>
                      ))}
                    </ul>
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
