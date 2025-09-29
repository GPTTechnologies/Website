import React from 'react';
import { Target, Users, Award, TrendingUp } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Years in Business', value: '25+' },
    { label: 'Projects Completed', value: '10,000+' },
    { label: 'Team Members', value: '50+' },
    { label: 'Industries Served', value: '15+' }
  ];

  const values = [
    {
      icon: Target,
      title: 'Precision First',
      description: 'Every part we machine meets the highest standards of accuracy and quality.'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Our skilled machinists and engineers bring decades of combined experience.'
    },
    {
      icon: Award,
      title: 'Quality Certified',
      description: 'ISO 9001 certified processes ensure consistent, reliable results.'
    },
    {
      icon: TrendingUp,
      title: 'Continuous Innovation',
      description: 'We invest in the latest technology to stay ahead of industry demands.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Engineering Excellence Since 1999
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                GPT Technologies has been at the forefront of precision manufacturing for over two decades. 
                Founded with a vision to deliver uncompromising quality and service, we've grown from a small 
                machine shop to a leading CNC manufacturing partner for industries worldwide.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our commitment to excellence, investment in cutting-edge technology, and dedication to 
                customer satisfaction have made us the trusted choice for complex manufacturing challenges.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-blue-700">{stat.value}</div>
                  <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="https://images.pexels.com/photos/3785935/pexels-photo-3785935.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Manufacturing facility"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mt-20">
          {/* CEO Section */}
          <div className="mb-20">
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="grid lg:grid-cols-3 gap-8 items-center">
                <div className="lg:col-span-1">
                  <div className="relative">
                    <img
                      src="/ceo.jpeg.jpeg"
                      alt="CEO of GPT Technologies"
                      className="w-full max-w-sm mx-auto rounded-xl object-cover aspect-square"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-xl" />
                  </div>
                </div>
                
                <div className="lg:col-span-2 space-y-6">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                      Meet Our CEO
                    </h3>
                    <div className="text-lg text-blue-700 font-medium mb-4">
                      G Sateesh Kumar
                    </div>
                  </div>
                  
                  <div className="space-y-4 text-gray-600 leading-relaxed">
                    <p>
                      With over 20 years of experience in precision manufacturing and mechanical engineering, 
                      G Sateesh Kumar founded GPT Technologies with a vision to revolutionize CNC machining 
                      through innovation, quality, and customer-centric service.
                    </p>
                    <p>
                      Under his visionary leadership, GPT Technologies has grown from a small machine shop to an 
                      industry-leading manufacturing partner, serving Fortune 500 companies across aerospace, 
                      automotive, and medical device industries.
                    </p>
                    <p>
                      Sateesh holds advanced degrees in Mechanical Engineering and is passionate about advancing manufacturing technology and 
                      developing the next generation of skilled machinists.
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-4 pt-4">
                    <div className="bg-blue-50 px-4 py-2 rounded-lg">
                      <span className="text-sm font-medium text-blue-700">Engineering Graduate</span>
                    </div>
                    <div className="bg-blue-50 px-4 py-2 rounded-lg">
                      <span className="text-sm font-medium text-blue-700">Industry Leader</span>
                    </div>
                    <div className="bg-blue-50 px-4 py-2 rounded-lg">
                      <span className="text-sm font-medium text-blue-700">30+ Years Experience</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center space-y-4 mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
              Our Core Values
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do and ensure we deliver exceptional results for every client.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 text-center"
                >
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-8 w-8 text-blue-700" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    {value.title}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;