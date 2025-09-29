import React from 'react';
import { Cog, Layers, Zap, Users, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Cog,
      title: 'CNC Milling',
      description: 'High-precision milling services for complex geometries and tight tolerances.',
      features: ['3, 4, and 5-axis milling', 'Complex geometries', '±0.0001" tolerance'],
      image: 'https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      icon: Layers,
      title: 'CNC Turning',
      description: 'Expert turning services for cylindrical parts with superior surface finishes.',
      features: ['Multi-axis turning', 'Live tooling', 'Superior finishes'],
      image: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      icon: Zap,
      title: 'Rapid Prototyping',
      description: 'Fast turnaround prototyping to accelerate your product development cycle.',
      features: ['24-48 hour turnaround', 'Design optimization', 'Material consultation'],
      image: 'https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      icon: Users,
      title: 'Production Runs',
      description: 'Scalable production manufacturing with consistent quality and on-time delivery.',
      features: ['Volume production', 'Quality systems', 'Supply chain support'],
      image: 'https://images.pexels.com/photos/3785935/pexels-photo-3785935.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Our Manufacturing Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From concept to production, we offer comprehensive CNC machining services 
            tailored to meet your specific requirements and industry standards.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="group bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="grid lg:grid-cols-2 gap-6 items-center">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="bg-blue-700 p-3 rounded-xl">
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                    </div>
                    
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-700">
                          <ArrowRight className="h-4 w-4 text-orange-500 mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <button className="inline-flex items-center text-blue-700 font-medium hover:text-blue-800 transition-colors duration-200 group-hover:translate-x-1">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </button>
                  </div>
                  
                  <div className="lg:order-first lg:odd:order-last">
                    <div className="relative overflow-hidden rounded-xl">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-700 to-blue-800 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Get a custom quote for your CNC machining needs. Our team of experts 
              is ready to help you bring your designs to life.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center px-8 py-3 bg-white text-blue-700 font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              Request Quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;