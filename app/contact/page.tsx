'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, MessageSquare } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { LiquidGlass } from '@/components/effects/LiquidGlass';
import { NeonGlow } from '@/components/effects/NeonGlow';
import { ParticleNetwork } from '@/components/backgrounds/ParticleNetwork';
import { CONTACT_EMAIL } from '@/lib/constants';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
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
                Contact Us
              </NeonGlow>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--foreground-muted)] max-w-3xl mx-auto">
              Get in touch with our team
            </p>
          </motion.div>
        </Container>
      </section>

      <section className="relative py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <LiquidGlass className="p-8">
                <h2 className="font-heading text-3xl font-bold mb-6">Get in Touch</h2>
                <p className="text-[var(--foreground-muted)] mb-8">
                  Have questions about our products, research, or services? We'd love to hear from you.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <Mail className="w-6 h-6 text-[var(--primary)]" />
                    <div>
                      <h3 className="font-subheading font-semibold">Email</h3>
                      <a href={`mailto:${CONTACT_EMAIL}`} className="text-[var(--primary)] hover:underline">
                        {CONTACT_EMAIL}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <MessageSquare className="w-6 h-6 text-[var(--primary)]" />
                    <div>
                      <h3 className="font-subheading font-semibold">Response Time</h3>
                      <p className="text-[var(--foreground-muted)]">We typically respond within 24 hours</p>
                    </div>
                  </div>
                </div>
              </LiquidGlass>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Card glass className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-[var(--foreground-muted)] mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-[var(--surface)] border border-[var(--primary)]/30 rounded-lg text-[var(--foreground)] focus:outline-none focus:border-[var(--primary)] transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--foreground-muted)] mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-[var(--surface)] border border-[var(--primary)]/30 rounded-lg text-[var(--foreground)] focus:outline-none focus:border-[var(--primary)] transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--foreground-muted)] mb-2">
                      Message
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={6}
                      className="w-full px-4 py-3 bg-[var(--surface)] border border-[var(--primary)]/30 rounded-lg text-[var(--foreground)] focus:outline-none focus:border-[var(--primary)] transition-colors resize-none"
                      required
                    />
                  </div>
                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </Card>
            </motion.div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
