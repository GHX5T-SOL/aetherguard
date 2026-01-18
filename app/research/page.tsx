'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Shield, Eye, FileText, Users, Zap, Target, Lock } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { HolographicPanel } from '@/components/effects/HolographicPanel';
import { LiquidGlass } from '@/components/effects/LiquidGlass';
import { NeonGlow } from '@/components/effects/NeonGlow';
import { ParticleNetwork } from '@/components/backgrounds/ParticleNetwork';

export default function ResearchPage() {
  return (
    <div className="relative min-h-screen">
      <ParticleNetwork />
      <Navbar />
      
      {/* Hero Section */}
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
                Research Department
              </NeonGlow>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--foreground-muted)] max-w-3xl mx-auto">
              Anticipating tomorrow's threats through deep research, offensive intelligence, and ethical infiltration
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Overview */}
      <section className="relative py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-4xl font-bold mb-6">
                <NeonGlow color="primary" intensity="medium">
                  Our Mission
                </NeonGlow>
              </h2>
              <p className="text-lg text-[var(--foreground-muted)] mb-4">
                At AetherGuard Labs, our research department exists to stay one step ahead of threat actors. We don't just respond to attacks—we anticipate them, study them, and build defenses before they become mainstream threats.
              </p>
              <p className="text-lg text-[var(--foreground-muted)] mb-4">
                Our research philosophy is built on three pillars:
              </p>
              <ul className="space-y-3">
                {[
                  'Proactive threat modeling using AI and machine learning',
                  'Ethical infiltration of threat actor networks',
                  'Open collaboration with the security community',
                ].map((item) => (
                  <li key={item} className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-[var(--accent)] mt-2 flex-shrink-0" />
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
                  <div className="flex items-center space-x-4">
                    <Brain className="w-12 h-12 text-[var(--primary)]" />
                    <div>
                      <h3 className="font-heading text-xl font-bold">AI Threat Modeling</h3>
                      <p className="text-sm text-[var(--foreground-muted)]">Systematic analysis of AI-enabled attacks</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Eye className="w-12 h-12 text-[var(--secondary)]" />
                    <div>
                      <h3 className="font-heading text-xl font-bold">Infiltration Operations</h3>
                      <p className="text-sm text-[var(--foreground-muted)]">Ethical intelligence gathering</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Shield className="w-12 h-12 text-[var(--accent)]" />
                    <div>
                      <h3 className="font-heading text-xl font-bold">Defense Development</h3>
                      <p className="text-sm text-[var(--foreground-muted)]">Building tomorrow's security tools</p>
                    </div>
                  </div>
                </div>
              </LiquidGlass>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* AI Threat Modeling */}
      <section className="relative py-20 bg-[var(--surface)]/50">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              <NeonGlow color="primary" intensity="medium">
                AI Threat Modeling
              </NeonGlow>
            </h2>
            <p className="text-lg text-[var(--foreground-muted)] max-w-3xl mx-auto">
              Understanding how threat actors will weaponize AI to attack Web3 systems
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'Prompt Injection Attacks',
                description: 'We study how AI agents can be manipulated through prompt engineering to exploit smart contracts, bypass security checks, and generate malicious code.',
                details: [
                  'Context manipulation techniques',
                  'Memory poisoning attacks',
                  'Automated exploit generation',
                ],
              },
              {
                icon: Brain,
                title: 'Deepfake Phishing',
                description: 'Research into AI-generated social engineering attacks targeting Web3 users through voice, video, and text impersonation.',
                details: [
                  'Voice cloning for wallet recovery',
                  'Video deepfakes for team impersonation',
                  'AI-generated phishing content',
                ],
              },
              {
                icon: Target,
                title: 'Agentic AI Exploits',
                description: 'Testing how autonomous AI agents can discover and exploit vulnerabilities in smart contracts without human intervention.',
                details: [
                  'Autonomous vulnerability discovery',
                  'Multi-step attack chains',
                  'Adaptive exploit generation',
                ],
              },
            ].map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <HolographicPanel>
                  <Card glass className="h-full">
                    <div className="space-y-4">
                      <div className="inline-flex p-3 rounded-lg bg-[var(--primary)]/10 border border-[var(--primary)]/30">
                        <project.icon className="w-8 h-8 text-[var(--primary)]" />
                      </div>
                      <h3 className="font-heading text-2xl font-bold">{project.title}</h3>
                      <p className="text-[var(--foreground-muted)]">{project.description}</p>
                      <ul className="space-y-2 pt-4 border-t border-[var(--primary)]/20">
                        {project.details.map((detail) => (
                          <li key={detail} className="flex items-center space-x-2 text-sm text-[var(--foreground-muted)]">
                            <div className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                </HolographicPanel>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Infiltration Operations */}
      <section className="relative py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              <NeonGlow color="secondary" intensity="medium">
                Infiltration Operations
              </NeonGlow>
            </h2>
            <p className="text-lg text-[var(--foreground-muted)] max-w-3xl mx-auto">
              Ethical intelligence gathering from threat actor networks
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <LiquidGlass className="p-8">
                <h3 className="font-heading text-3xl font-bold mb-6 text-[var(--secondary)]">
                  Operation Phantom Network
                </h3>
                <p className="text-lg text-[var(--foreground-muted)] mb-6">
                  Over a six-month period, our research team successfully infiltrated a sophisticated drainer ring operating across multiple blockchain networks. This operation provided unprecedented insights into how modern threat actors operate.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="font-subheading font-semibold text-[var(--foreground)] mb-3">Methodology</h4>
                    <ul className="space-y-2 text-[var(--foreground-muted)]">
                      <li>• Created undercover personas with credible backstories</li>
                      <li>• Established trust through extended engagement</li>
                      <li>• Documented all interactions ethically and legally</li>
                      <li>• Coordinated with law enforcement when appropriate</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-subheading font-semibold text-[var(--foreground)] mb-3">Intelligence Gathered</h4>
                    <ul className="space-y-2 text-[var(--foreground-muted)]">
                      <li>• 47 threat actors identified and mapped</li>
                      <li>• 12 new attack vectors discovered</li>
                      <li>• Infrastructure and C2 servers documented</li>
                      <li>• AI tooling and automation methods revealed</li>
                    </ul>
                  </div>
                </div>

                <div className="border-t border-[var(--secondary)]/20 pt-6">
                  <h4 className="font-subheading font-semibold text-[var(--foreground)] mb-3">Ethics & Legal Compliance</h4>
                  <p className="text-[var(--foreground-muted)]">
                    All infiltration operations are conducted under strict ethical guidelines and legal oversight. We work closely with legal counsel and law enforcement to ensure our methods are lawful and responsible. No illegal activities are engaged in, and all intelligence is used solely for defensive purposes.
                  </p>
                </div>
              </LiquidGlass>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <LiquidGlass className="p-8">
                <h3 className="font-heading text-2xl font-bold mb-4">Discovered Tactics</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: 'Social Engineering Automation',
                      description: 'Threat actors use AI chatbots to engage with potential victims at scale, maintaining conversations across multiple platforms simultaneously.',
                    },
                    {
                      title: 'Multi-Chain Drainer Infrastructure',
                      description: 'Sophisticated drainer scripts that automatically adapt to different blockchain networks and wallet types.',
                    },
                    {
                      title: 'Phishing Site Generation',
                      description: 'AI-powered tools that generate convincing phishing sites in minutes, complete with legitimate-looking branding and security indicators.',
                    },
                  ].map((tactic) => (
                    <div key={tactic.title} className="border-l-2 border-[var(--secondary)]/50 pl-4">
                      <h4 className="font-subheading font-semibold text-[var(--foreground)] mb-1">
                        {tactic.title}
                      </h4>
                      <p className="text-[var(--foreground-muted)]">{tactic.description}</p>
                    </div>
                  ))}
                </div>
              </LiquidGlass>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Research Projects */}
      <section className="relative py-20 bg-[var(--surface)]/50">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              <NeonGlow color="accent" intensity="medium">
                Active Research Projects
              </NeonGlow>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Brain,
                title: 'AI Agent Exploit Benchmarking',
                description: 'Building a comprehensive benchmark suite to evaluate how AI agents can autonomously discover and exploit smart contract vulnerabilities. Similar to SCONE-bench but focused on Web3 security.',
                status: 'In Progress',
                progress: 75,
              },
              {
                icon: FileText,
                title: 'Logic Vulnerability Detection',
                description: 'Combining LLMs with static and dynamic analysis to detect deep logic flaws in smart contracts that traditional tools miss. Using mixture-of-experts architectures for improved accuracy.',
                status: 'In Progress',
                progress: 60,
              },
              {
                icon: Target,
                title: 'Graph Neural Networks for Vulnerability Localization',
                description: 'Training GNN models to precisely localize vulnerabilities at the line level in smart contract code, providing developers with exact remediation guidance.',
                status: 'In Progress',
                progress: 45,
              },
              {
                icon: Shield,
                title: 'Mock Site Generation for Training',
                description: 'Creating realistic fake websites representing fictional companies with hidden threats. These serve as training material and live testing domains for our scanning tools.',
                status: 'Active',
                progress: 90,
              },
            ].map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <HolographicPanel>
                  <Card glass className="h-full">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="inline-flex p-3 rounded-lg bg-[var(--accent)]/10 border border-[var(--accent)]/30">
                          <project.icon className="w-6 h-6 text-[var(--accent)]" />
                        </div>
                        <span className="text-xs px-3 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/30">
                          {project.status}
                        </span>
                      </div>
                      <h3 className="font-heading text-2xl font-bold">{project.title}</h3>
                      <p className="text-[var(--foreground-muted)]">{project.description}</p>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-[var(--foreground-muted)]">Progress</span>
                          <span className="text-[var(--accent)] font-semibold">{project.progress}%</span>
                        </div>
                        <div className="h-2 bg-[var(--surface)] rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${project.progress}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.3 }}
                            className="h-full bg-gradient-to-r from-[var(--accent)] to-[var(--primary)]"
                          />
                        </div>
                      </div>
                    </div>
                  </Card>
                </HolographicPanel>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Publications */}
      <section className="relative py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              <NeonGlow color="primary" intensity="medium">
                Publications & Whitepapers
              </NeonGlow>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'AI-Assisted Phishing in Web3: A Comprehensive Analysis',
                description: 'Deep dive into how threat actors are using AI to create convincing phishing campaigns targeting cryptocurrency users.',
                date: '2024-12',
                type: 'Whitepaper',
              },
              {
                title: 'Operation Phantom Network: Infiltrating Drainer Rings',
                description: 'Detailed case study of our six-month infiltration operation and the intelligence gathered.',
                date: '2024-11',
                type: 'Case Study',
              },
              {
                title: 'Smart Contract Logic Vulnerabilities: Detection and Prevention',
                description: 'Technical analysis of logic flaws in smart contracts and how AI can help detect them.',
                date: '2024-10',
                type: 'Research Paper',
              },
            ].map((pub, index) => (
              <motion.div
                key={pub.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card glass className="h-full cursor-pointer hover:border-[var(--primary)]/50 transition-colors">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs px-2 py-1 rounded bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/30">
                        {pub.type}
                      </span>
                      <span className="text-xs text-[var(--foreground-muted)]">{pub.date}</span>
                    </div>
                    <h3 className="font-heading text-xl font-bold">{pub.title}</h3>
                    <p className="text-sm text-[var(--foreground-muted)]">{pub.description}</p>
                    <button className="text-sm text-[var(--primary)] hover:underline">
                      Read More →
                    </button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Research Team */}
      <section className="relative py-20 bg-[var(--surface)]/50">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              <NeonGlow color="secondary" intensity="medium">
                Research Team
              </NeonGlow>
            </h2>
            <p className="text-lg text-[var(--foreground-muted)] max-w-2xl mx-auto">
              Our team of security researchers, AI experts, and ethical hackers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Dr. Sarah Chen',
                role: 'Head of Research',
                expertise: 'AI Security, Threat Modeling',
                bio: 'Former security researcher at leading blockchain security firms. PhD in Computer Science with focus on AI-enabled attacks.',
              },
              {
                name: 'Marcus Rodriguez',
                role: 'Senior Threat Intelligence Analyst',
                expertise: 'Infiltration Operations, Social Engineering',
                bio: '15+ years in cybersecurity. Expert in ethical hacking and threat actor network analysis.',
              },
              {
                name: 'Dr. James Park',
                role: 'AI Research Lead',
                expertise: 'Machine Learning, LLM Security',
                bio: 'Published researcher in AI safety and adversarial machine learning. Former ML engineer at top tech companies.',
              },
            ].map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <HolographicPanel>
                  <Card glass className="text-center">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-[var(--primary)]/20 to-[var(--secondary)]/20 border-2 border-[var(--primary)]/30 flex items-center justify-center">
                      <Users className="w-12 h-12 text-[var(--primary)]" />
                    </div>
                    <h3 className="font-heading text-xl font-bold mb-1">{member.name}</h3>
                    <p className="text-sm text-[var(--primary)] mb-2">{member.role}</p>
                    <p className="text-xs text-[var(--foreground-muted)] mb-3">{member.expertise}</p>
                    <p className="text-sm text-[var(--foreground-muted)]">{member.bio}</p>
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
