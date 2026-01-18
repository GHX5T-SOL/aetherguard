'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Globe, Trophy, BookOpen, Target, Award, CheckCircle, Shield } from 'lucide-react';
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

export default function TrainingPage() {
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
              <NeonGlow color="accent" intensity="high">
                Training Academy
              </NeonGlow>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--foreground-muted)] max-w-3xl mx-auto">
              Free online training to master Web3 security
            </p>
          </motion.div>
        </Container>
      </section>

      <section className="relative py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-4xl font-bold mb-6">
                <NeonGlow color="primary" intensity="medium">
                  Learn by Doing
                </NeonGlow>
              </h2>
              <p className="text-lg text-[var(--foreground-muted)] mb-6">
                Our free training program combines interactive modules with live practice domains. Learn to identify threats by scanning real websites created by our research team.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Interactive modules with quizzes',
                  'Live training domains with hidden threats',
                  'Real-time scanning practice',
                  'Certification badges upon completion',
                ].map((item) => (
                  <li key={item} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-[var(--accent)]" />
                    <span className="text-[var(--foreground-muted)]">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <LiquidGlass className="p-8">
                <div className="space-y-6">
                  <div className="text-center">
                    <GraduationCap className="w-16 h-16 text-[var(--accent)] mx-auto mb-4" />
                    <h3 className="font-heading text-2xl font-bold mb-2">Free Training</h3>
                    <p className="text-[var(--foreground-muted)]">All modules are completely free</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="font-heading text-3xl font-bold text-[var(--primary)] mb-1">12+</div>
                      <div className="text-sm text-[var(--foreground-muted)]">Modules</div>
                    </div>
                    <div className="text-center">
                      <div className="font-heading text-3xl font-bold text-[var(--secondary)] mb-1">50+</div>
                      <div className="text-sm text-[var(--foreground-muted)]">Live Domains</div>
                    </div>
                  </div>
                </div>
              </LiquidGlass>
            </motion.div>
          </div>

          <div className="mb-16">
            <h3 className="font-heading text-3xl font-bold mb-8 text-center">
              Consumer Training Modules
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Phishing Detection 101',
                  description: 'Learn to identify phishing emails, fake websites, and social engineering attempts',
                  icon: Target,
                  progress: 0,
                },
                {
                  title: 'Wallet Drainer Identification',
                  description: 'Understand how drainers work and how to spot them before connecting your wallet',
                  icon: Shield,
                  progress: 0,
                },
                {
                  title: 'Smart Contract Red Flags',
                  description: 'Recognize warning signs in smart contracts and token projects',
                  icon: BookOpen,
                  progress: 0,
                },
              ].map((module, index) => (
                <motion.div
                  key={module.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <HolographicPanel>
                    <Card glass className="h-full">
                      <div className="space-y-4">
                        <module.icon className="w-8 h-8 text-[var(--primary)]" />
                        <h4 className="font-heading text-xl font-bold">{module.title}</h4>
                        <p className="text-sm text-[var(--foreground-muted)]">{module.description}</p>
                        <Button variant="ghost" size="sm" className="w-full">
                          Start Module
                        </Button>
                      </div>
                    </Card>
                  </HolographicPanel>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mb-16">
            <h3 className="font-heading text-3xl font-bold mb-8 text-center">
              Live Training Domains
            </h3>
            <p className="text-center text-[var(--foreground-muted)] mb-8 max-w-3xl mx-auto">
              Our research team has created realistic fake websites representing fictional companies. Each site contains hidden threats—your job is to find them using our scanning tool.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: 'CryptoExchange Pro', domain: 'training.cryptoexchange-pro.test', threats: 3 },
                { name: 'DeFi Yield Farm', domain: 'training.defiyield.test', threats: 2 },
                { name: 'NFT Marketplace', domain: 'training.nftmarket.test', threats: 4 },
                { name: 'Token Launchpad', domain: 'training.tokenlaunch.test', threats: 2 },
                { name: 'Wallet Service', domain: 'training.walletservice.test', threats: 3 },
                { name: 'Staking Platform', domain: 'training.staking.test', threats: 2 },
              ].map((site, index) => (
                <motion.div
                  key={site.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card glass className="h-full">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-heading text-lg font-bold">{site.name}</h4>
                        <span className="text-xs px-2 py-1 rounded bg-[var(--secondary)]/10 text-[var(--secondary)] border border-[var(--secondary)]/30">
                          {site.threats} threats
                        </span>
                      </div>
                      <p className="text-sm text-[var(--foreground-muted)] font-mono">{site.domain}</p>
                      <Button variant="primary" size="sm" className="w-full">
                        Scan This Site
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mb-16">
            <h3 className="font-heading text-3xl font-bold mb-8 text-center">
              Certification Program
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  level: 'Novice',
                  title: 'Web3 Security Novice',
                  requirements: ['Complete 3 consumer modules', 'Scan 5 training domains', 'Pass quiz with 80%'],
                  icon: BookOpen,
                },
                {
                  level: 'Intermediate',
                  title: 'Verified Consumer Specialist',
                  requirements: ['Complete all consumer modules', 'Scan 20 training domains', 'Pass advanced quiz'],
                  icon: Award,
                },
                {
                  level: 'Advanced',
                  title: 'Security Researcher',
                  requirements: ['Complete all modules', 'Contribute findings', 'Pass final assessment'],
                  icon: Trophy,
                },
              ].map((cert, index) => (
                <motion.div
                  key={cert.level}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <HolographicPanel>
                    <Card glass className="h-full text-center">
                      <div className="space-y-4">
                        <cert.icon className="w-12 h-12 text-[var(--accent)] mx-auto" />
                        <div>
                          <span className="text-xs px-2 py-1 rounded bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/30">
                            {cert.level}
                          </span>
                        </div>
                        <h4 className="font-heading text-xl font-bold">{cert.title}</h4>
                        <ul className="space-y-2 text-sm text-[var(--foreground-muted)] text-left">
                          {cert.requirements.map((req) => (
                            <li key={req} className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-[var(--accent)] mt-0.5 flex-shrink-0" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Card>
                  </HolographicPanel>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
