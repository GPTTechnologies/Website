import React from 'react';
import { Settings, Gauge, Cpu, Shield } from 'lucide-react';

const Equipment = () => {
  const capabilities = [
    {
      icon: Settings,
      title: 'Advanced CNC Machines',
      description: 'State-of-the-art 3, 4, and 5-axis CNC mills and lathes',
      specs: ['Haas VF-4SS 5-axis mill', 'DMG Mori NLX 2500 lathe', 'Mazak Integrex multi-tasking']
    },
    {
      icon: Gauge,
      title: 'Precision Measuring',
      description: 'Comprehensive quality control and inspection equipment',
      specs: ['Zeiss CMM measuring', 'Surface roughness testing', 'Hardness testing']
    },
    {
      icon: Cpu,
      title: 'CAD/CAM Software',
      description: 'Latest design and manufacturing software solutions',
      specs: ['Mastercam programming', 'SolidWorks design', 'GibbsCAM machining']
    },
    {
      icon: Shield,
      title: 'Quality Systems',
      description: 'Certified quality management and traceability',
      specs: ['ISO 9001:2015 certified', 'Full traceability', 'Statistical process control']
    }
  ];

  const materials = [
    'Aluminum Alloys',
    'Stainless Steel',
    'Carbon Steel',
    'Titanium',
    'Brass & Bronze',
    'Engineering Plastics',
    'Exotic Alloys',
    'Tool Steels'
  ];

  return (
    <section id="equipment" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Advanced Equipment & Capabilities
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our modern facility houses cutting-edge CNC equipment and precision measuring instruments 
            to handle the most demanding manufacturing requirements.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {capabilities.map((capability, index) => {
            const IconComponent = capability.icon;
            return (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-700 p-3 rounded-xl flex-shrink-0">
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {capability.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {capability.description}
                    </p>
                    <ul className="space-y-1">
                      {capability.specs.map((spec, idx) => (
                        <li key={idx} className="text-sm text-gray-700 flex items-center">
                          <div className="w-2 h-2 bg-orange-500 rounded-full mr-3 flex-shrink-0" />
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Materials */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900">Materials We Work With</h3>
            <p className="text-gray-600 leading-relaxed">
              We machine a wide variety of materials to meet diverse industry requirements, 
              from common metals to exotic alloys and engineering plastics.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {materials.map((material, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-4 text-center hover:border-blue-300 hover:shadow-sm transition-all duration-200"
                >
                  <span className="text-gray-800 font-medium">{material}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="CNC Equipment"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            
            {/* Overlay Card */}
            <div className="absolute -bottom-6 left-6 right-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-700">±0.0001"</div>
                  <div className="text-sm text-gray-600">Tolerance</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-700">24/7</div>
                  <div className="text-sm text-gray-600">Operations</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Equipment;