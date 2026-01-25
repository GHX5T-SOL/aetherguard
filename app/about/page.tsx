'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Shield, Heart } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { HolographicPanel } from '@/components/effects/HolographicPanel';
import { NeonGlow } from '@/components/effects/NeonGlow';
import { ParticleNetwork } from '@/components/backgrounds/ParticleNetwork';
import { COMPANY_NAME, COMPANY_TAGLINE } from '@/lib/constants';

export default function AboutPage() {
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
                About Us
              </NeonGlow>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--foreground-muted)] max-w-3xl mx-auto">
              {COMPANY_TAGLINE}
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
                <NeonGlow color="primary" intensity="medium">Our Story</NeonGlow>
              </h2>
              <p className="text-lg text-[var(--foreground-muted)] mb-4">
                {COMPANY_NAME} was founded in 2024 by a team of security researchers who saw the growing threat of AI-enabled attacks in the Web3 space. 
                We recognized that traditional security tools were not keeping pace with the sophistication of modern threat actors.
              </p>
              <p className="text-lg text-[var(--foreground-muted)] mb-4">
                Our mission is to make Web3 safe for everyone—developers building the future of decentralized applications, 
                and consumers exploring the possibilities of blockchain technology.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Target, label: 'Mission', value: 'Security' },
                  { icon: Shield, label: 'Focus', value: 'Web3' },
                  { icon: Heart, label: 'Values', value: 'Ethics' },
                  { icon: Shield, label: 'Protection', value: 'AI Era' },
                ].map((item) => (
                  <Card key={item.label} glass className="text-center p-6">
                    <item.icon className="w-8 h-8 text-[var(--primary)] mx-auto mb-3" />
                    <div className="font-heading text-2xl font-bold text-[var(--primary)] mb-1">{item.value}</div>
                    <div className="text-sm text-[var(--foreground-muted)]">{item.label}</div>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="mb-16">
            <h2 className="font-heading text-4xl font-bold mb-8 text-center">
              <NeonGlow color="secondary" intensity="medium">Our Values</NeonGlow>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Transparency',
                  description: 'We believe in open communication and responsible disclosure of security findings.',
                },
                {
                  title: 'Innovation',
                  description: 'We push the boundaries of what\'s possible in security research and tooling.',
                },
                {
                  title: 'Ethics',
                  description: 'All our research and operations are conducted ethically and legally.',
                },
              ].map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <HolographicPanel>
                    <Card glass className="h-full text-center">
                      <h3 className="font-heading text-2xl font-bold mb-4">{value.title}</h3>
                      <p className="text-[var(--foreground-muted)]">{value.description}</p>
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
