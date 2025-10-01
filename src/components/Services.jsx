import { Home, Building2, Sparkles, Droplets, Wind, Trash2 } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Home,
      title: 'Residential Cleaning',
      description: 'Keep your home spotless with our comprehensive residential cleaning services. From regular maintenance to deep cleaning, we handle it all.',
      features: ['Regular Cleaning', 'Deep Cleaning', 'Move In/Out', 'Custom Schedules'],
    },
    {
      icon: Building2,
      title: 'Commercial Cleaning',
      description: 'Professional cleaning solutions for offices, retail spaces, and commercial properties. Maintain a pristine environment for your business.',
      features: ['Office Cleaning', 'Retail Spaces', 'Post-Hours Service', 'Flexible Scheduling'],
    },
    {
      icon: Sparkles,
      title: 'Specialty Services',
      description: 'Specialized cleaning services tailored to your unique needs. We go beyond standard cleaning to deliver exceptional results.',
      features: ['Post-Construction', 'Carpet Cleaning', 'Window Cleaning', 'Strip & Wax'],
    },
    {
      icon: Droplets,
      title: 'Sanitization',
      description: 'Thorough sanitization and disinfection services to keep your space healthy and safe for everyone.',
      features: ['Restroom Sanitization', 'High-Touch Areas', 'Eco-Friendly Products', 'Health-Focused'],
    },
    {
      icon: Wind,
      title: 'Floor Care',
      description: 'Expert floor cleaning and maintenance for all surface types. Keep your floors looking their best.',
      features: ['Mopping', 'Vacuuming', 'Strip & Wax', 'Polish & Buff'],
    },
    {
      icon: Trash2,
      title: 'Waste Management',
      description: 'Efficient trash removal and waste management services to keep your property clean and organized.',
      features: ['Trash Removal', 'Recycling', 'Disposal Services', 'Regular Pickup'],
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Cleaning Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive cleaning solutions for every need. Professional, reliable, and always thorough.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-primary hover:shadow-lg transition-all duration-300 group"
              >
                <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all">
                  <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="/services"
            className="inline-block bg-primary text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary-dark transition-all transform hover:scale-105"
          >
            View All Services
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
