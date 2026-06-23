"use client";
import { Container } from '../../Container';
import { Layers, Zap, Shield, Smartphone } from 'lucide-react';

const services = [
  {
    icon: <Zap className="h-6 w-6 text-primary-600" />,
    title: 'High Performance',
    description: 'Blazing fast applications built on modern stacks like React, Vite, and Next.js.'
  },
  {
    icon: <Layers className="h-6 w-6 text-primary-600" />,
    title: 'Scalable Architecture',
    description: 'Clean codebases designed to grow with your startup from day one.'
  },
  {
    icon: <Smartphone className="h-6 w-6 text-primary-600" />,
    title: 'Responsive Design',
    description: 'Flawless experiences across mobile, tablet, and desktop devices.'
  },
  {
    icon: <Shield className="h-6 w-6 text-primary-600" />,
    title: 'Enterprise Security',
    description: 'Built-in best practices to keep your user data safe and compliant.'
  }
];

export const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything you need to launch</h2>
          <p className="text-lg text-gray-600">
            We provide comprehensive development solutions tailored for modern digital businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
