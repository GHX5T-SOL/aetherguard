'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { HolographicPanel } from '@/components/effects/HolographicPanel';
import { NeonGlow } from '@/components/effects/NeonGlow';
import { ParticleNetwork } from '@/components/backgrounds/ParticleNetwork';

export default function BlogPage() {
  const posts = [
    {
      title: 'AI-Powered Phishing: The New Threat Landscape',
      excerpt: 'How threat actors are using AI to create convincing phishing campaigns targeting Web3 users.',
      author: 'Dr. Sarah Chen',
      date: '2024-12-15',
      category: 'Research',
    },
    {
      title: 'Smart Contract Reentrancy: Detection and Prevention',
      excerpt: 'A deep dive into reentrancy vulnerabilities and how our tools detect them before deployment.',
      author: 'Marcus Rodriguez',
      date: '2024-12-10',
      category: 'Technical',
    },
    {
      title: 'Operation Phantom Network: What We Learned',
      excerpt: 'Insights from our six-month infiltration operation and the intelligence gathered.',
      author: 'Research Team',
      date: '2024-12-05',
      category: 'Case Study',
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
                Blog & Insights
              </NeonGlow>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--foreground-muted)] max-w-3xl mx-auto">
              Latest research, insights, and security updates
            </p>
          </motion.div>
        </Container>
      </section>

      <section className="relative py-20">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <motion.div
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <HolographicPanel>
                  <Card glass className="h-full cursor-pointer hover:border-[var(--primary)]/50 transition-colors">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs px-2 py-1 rounded bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/30">
                          {post.category}
                        </span>
                        <div className="flex items-center space-x-1 text-xs text-[var(--foreground-muted)]">
                          <Calendar className="w-3 h-3" />
                          <span>{post.date}</span>
                        </div>
                      </div>
                      <h3 className="font-heading text-xl font-bold">{post.title}</h3>
                      <p className="text-sm text-[var(--foreground-muted)]">{post.excerpt}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-[var(--primary)]/20">
                        <div className="flex items-center space-x-2 text-sm text-[var(--foreground-muted)]">
                          <User className="w-4 h-4" />
                          <span>{post.author}</span>
                        </div>
                        <button className="text-[var(--primary)] hover:underline flex items-center space-x-1">
                          <span>Read More</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </Card>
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
