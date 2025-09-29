import React from 'react';
import { Plane, Car, Zap, Heart, Cpu, Wrench } from 'lucide-react';

const Industries = () => {
  const industries = [
    {
      icon: Plane,
      title: 'Aerospace',
      description: 'Critical components for aircraft and space applications with stringent quality requirements.',
      examples: ['Engine components', 'Landing gear parts', 'Structural elements']
    },
    {
      icon: Car,
      title: 'Automotive',
      description: 'Precision parts for automotive systems, from prototypes to high-volume production.',
      examples: ['Engine blocks', 'Transmission parts', 'Suspension components']
    },
    {
      icon: Heart,
      title: 'Medical',
      description: 'FDA-compliant manufacturing for medical devices and surgical instruments.',
      examples: ['Surgical instruments', 'Implant components', 'Diagnostic equipment']
    },
    {
      icon: Zap,
      title: 'Electronics',
      description: 'Precision housings and components for electronic and telecommunications equipment.',
      examples: ['Heat sinks', 'Connector housings', 'RF components']
    },
    {
      icon: Cpu,
      title: 'Semiconductor',
      description: 'Ultra-precision components for semiconductor manufacturing equipment.',
      examples: ['Vacuum chambers', 'Process fixtures', 'Alignment tools']
    },
    {
      icon: Wrench,
      title: 'Industrial',
      description: 'Heavy-duty components for industrial machinery and manufacturing equipment.',
      examples: ['Hydraulic components', 'Pump housings', 'Machine bases']
    }
  ];

  return (
    <section id="industries" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Industries We Serve
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our expertise spans across critical industries, delivering precision-machined components 
            that meet the most demanding specifications and regulatory requirements.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => {
            const IconComponent = industry.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="bg-blue-100 p-3 rounded-xl group-hover:bg-blue-700 transition-colors duration-300">
                    <IconComponent className="h-6 w-6 text-blue-700 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{industry.title}</h3>
                </div>
                
                <p className="text-gray-600 leading-relaxed mb-4">
                  {industry.description}
                </p>
                
                <div className="space-y-2">
                  <div className="text-sm font-medium text-gray-800 mb-2">Key Applications:</div>
                  {industry.examples.map((example, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-3 flex-shrink-0" />
                      {example}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Certifications */}
        <div className="mt-20 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Industry Certifications & Standards
            </h3>
            <p className="text-gray-600 mb-8 max-w-3xl mx-auto">
              We maintain certifications and adhere to industry standards to ensure 
              our manufacturing processes meet the highest quality requirements.
            </p>
            
            <div className="flex flex-wrap justify-center items-center gap-8">
              <div className="text-center">
                <div className="text-lg font-bold text-blue-700">ISO 9001:2015</div>
                <div className="text-sm text-gray-600">Quality Management</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-blue-700">AS9100</div>
                <div className="text-sm text-gray-600">Aerospace Standards</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-blue-700">ITAR</div>
                <div className="text-sm text-gray-600">Registered</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-blue-700">FDA</div>
                <div className="text-sm text-gray-600">Compliant</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Industries;