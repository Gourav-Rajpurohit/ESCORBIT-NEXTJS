"use client";
import { Container } from '../../Container';

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 lg:py-32">
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2">
            <div className="aspect-square rounded-3xl bg-gray-100 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-100 to-white/50 mix-blend-multiply"></div>
              {/* Placeholder for an image */}
              <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                <span className="text-sm tracking-widest uppercase">Office/Team Image</span>
              </div>
            </div>
          </div>
          
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Built by developers, for modern startups
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Escorbit, we understand that time-to-market is critical. That's why we've designed a development process that focuses on delivering high-quality, scalable frontend architecture without the enterprise overhead.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our team bridges the gap between beautiful design and robust engineering, ensuring your product not only looks great but performs flawlessly.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gray-100">
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-1">50+</div>
                <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Projects Launched</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-1">99%</div>
                <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
