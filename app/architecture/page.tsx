'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Server, Cpu, Database, Shield, Network, Code, Brain, Lock } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { HolographicPanel } from '@/components/effects/HolographicPanel';
import { LiquidGlass } from '@/components/effects/LiquidGlass';
import { NeonGlow } from '@/components/effects/NeonGlow';
import { ParticleNetwork } from '@/components/backgrounds/ParticleNetwork';

export default function ArchitecturePage() {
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
                Technical Architecture
              </NeonGlow>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--foreground-muted)] max-w-3xl mx-auto">
              Built for scale, security, and performance
            </p>
          </motion.div>
        </Container>
      </section>

      <section className="relative py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <LiquidGlass className="p-8">
              <h2 className="font-heading text-3xl font-bold mb-6">System Overview</h2>
              <p className="text-lg text-[var(--foreground-muted)] mb-6">
                Our platform is built on a microservices architecture designed for high availability, scalability, and security. 
                The system consists of multiple specialized services that work together to provide comprehensive security analysis.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <Server className="w-12 h-12 text-[var(--primary)] mx-auto mb-3" />
                  <h3 className="font-heading text-xl font-bold mb-2">Microservices</h3>
                  <p className="text-sm text-[var(--foreground-muted)]">Containerized services for independent scaling</p>
                </div>
                <div className="text-center">
                  <Network className="w-12 h-12 text-[var(--secondary)] mx-auto mb-3" />
                  <h3 className="font-heading text-xl font-bold mb-2">API Gateway</h3>
                  <p className="text-sm text-[var(--foreground-muted)]">Unified entry point with rate limiting</p>
                </div>
                <div className="text-center">
                  <Database className="w-12 h-12 text-[var(--accent)] mx-auto mb-3" />
                  <h3 className="font-heading text-xl font-bold mb-2">Distributed Storage</h3>
                  <p className="text-sm text-[var(--foreground-muted)]">Encrypted data storage with redundancy</p>
                </div>
              </div>
            </LiquidGlass>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-4xl font-bold mb-6">
                <NeonGlow color="primary" intensity="medium">Frontend Architecture</NeonGlow>
              </h2>
              <div className="space-y-4">
                <Card glass>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Code className="w-6 h-6 text-[var(--primary)]" />
                      <h3 className="font-heading text-xl font-bold">Next.js 14+</h3>
                    </div>
                    <p className="text-[var(--foreground-muted)]">React framework with App Router for optimal performance</p>
                  </div>
                </Card>
                <Card glass>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Cpu className="w-6 h-6 text-[var(--primary)]" />
                      <h3 className="font-heading text-xl font-bold">Three.js / React Three Fiber</h3>
                    </div>
                    <p className="text-[var(--foreground-muted)]">3D graphics and interactive visualizations</p>
                  </div>
                </Card>
                <Card glass>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Brain className="w-6 h-6 text-[var(--primary)]" />
                      <h3 className="font-heading text-xl font-bold">Framer Motion</h3>
                    </div>
                    <p className="text-[var(--foreground-muted)]">Smooth animations and transitions</p>
                  </div>
                </Card>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-4xl font-bold mb-6">
                <NeonGlow color="secondary" intensity="medium">Backend Services</NeonGlow>
              </h2>
              <div className="space-y-4">
                <Card glass>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Server className="w-6 h-6 text-[var(--secondary)]" />
                      <h3 className="font-heading text-xl font-bold">Scanning Engine</h3>
                    </div>
                    <p className="text-[var(--foreground-muted)]">Multi-engine scanner: static, dynamic, and AI analysis</p>
                  </div>
                </Card>
                <Card glass>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Brain className="w-6 h-6 text-[var(--secondary)]" />
                      <h3 className="font-heading text-xl font-bold">AI/ML Pipeline</h3>
                    </div>
                    <p className="text-[var(--foreground-muted)]">LLM-based vulnerability detection and analysis</p>
                  </div>
                </Card>
                <Card glass>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Shield className="w-6 h-6 text-[var(--secondary)]" />
                      <h3 className="font-heading text-xl font-bold">Sandbox Environment</h3>
                    </div>
                    <p className="text-[var(--foreground-muted)]">Isolated execution environments for safe testing</p>
                  </div>
                </Card>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h2 className="font-heading text-4xl font-bold mb-8 text-center">
              <NeonGlow color="accent" intensity="medium">AI/ML Pipeline</NeonGlow>
            </h2>
            <LiquidGlass className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { step: '1', title: 'Data Collection', desc: 'Gather smart contracts and threat data' },
                  { step: '2', title: 'Preprocessing', desc: 'Normalize and tokenize code' },
                  { step: '3', title: 'Model Inference', desc: 'LLM and GNN analysis' },
                  { step: '4', title: 'Post-Processing', desc: 'Generate reports and suggestions' },
                ].map((item) => (
                  <div key={item.step} className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[var(--accent)]/10 border-2 border-[var(--accent)]/30 flex items-center justify-center">
                      <span className="font-heading text-2xl font-bold text-[var(--accent)]">{item.step}</span>
                    </div>
                    <h3 className="font-heading text-lg font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-[var(--foreground-muted)]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </LiquidGlass>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-heading text-4xl font-bold mb-8 text-center">
              <NeonGlow color="primary" intensity="medium">Security & Privacy</NeonGlow>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: Lock,
                  title: 'Encryption',
                  description: 'End-to-end encryption for all data in transit and at rest. AES-256 encryption standard.',
                },
                {
                  icon: Shield,
                  title: 'Zero Trust',
                  description: 'Zero-trust architecture with strict access controls and continuous verification.',
                },
                {
                  icon: Database,
                  title: 'Data Privacy',
                  description: 'GDPR and CCPA compliant. User data is anonymized and never shared with third parties.',
                },
                {
                  icon: Network,
                  title: 'Sandboxing',
                  description: 'All code execution happens in isolated sandbox environments to prevent any security risks.',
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
                    <Card glass>
                      <div className="space-y-4">
                        <item.icon className="w-8 h-8 text-[var(--primary)]" />
                        <h3 className="font-heading text-xl font-bold">{item.title}</h3>
                        <p className="text-[var(--foreground-muted)]">{item.description}</p>
                      </div>
                    </Card>
                  </HolographicPanel>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
