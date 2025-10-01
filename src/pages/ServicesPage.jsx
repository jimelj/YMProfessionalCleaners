import { Home, Building2, Sparkles, Droplets, Wind, Trash2, CheckCircle2, XCircle } from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      icon: Home,
      title: 'Standard Cleaning',
      description: 'Our most popular service for regular maintenance of your home or office.',
      included: [
        'Dusting all surfaces',
        'Vacuuming all floors',
        'Mopping hard floors',
        'Cleaning bathrooms',
        'Kitchen cleaning',
        'Trash removal',
      ],
      notIncluded: [
        'Inside appliances',
        'Window cleaning',
        'Carpet deep cleaning',
      ],
      pricing: 'Starting at $100',
    },
    {
      icon: Sparkles,
      title: 'Deep Cleaning',
      description: 'Thorough, intensive cleaning for those hard-to-reach areas and stubborn dirt.',
      included: [
        'Everything in Standard Cleaning',
        'Baseboards and trim',
        'Light fixtures',
        'Inside cabinets',
        'Behind appliances',
        'Detailed bathroom scrubbing',
      ],
      notIncluded: [
        'Carpet shampooing',
        'Exterior windows',
        'Garage cleaning',
      ],
      pricing: 'Starting at $150',
    },
    {
      icon: Building2,
      title: 'Move In/Out Cleaning',
      description: 'Complete cleaning for properties being vacated or prepared for new occupants.',
      included: [
        'Everything in Deep Cleaning',
        'Inside all appliances',
        'Inside all cabinets and drawers',
        'Closet cleaning',
        'Wall spot cleaning',
        'Switch plates and outlets',
      ],
      notIncluded: [
        'Carpet replacement',
        'Painting',
        'Major repairs',
      ],
      pricing: 'Starting at $180',
    },
    {
      icon: Wind,
      title: 'Post Construction Cleanup',
      description: 'Specialized cleaning for properties after renovation or construction work.',
      included: [
        'Dust and debris removal',
        'Window cleaning',
        'Floor cleaning and polishing',
        'Paint splatter removal',
        'Fixture cleaning',
        'Final walkthrough',
      ],
      notIncluded: [
        'Hazardous material removal',
        'Major debris hauling',
        'Exterior pressure washing',
      ],
      pricing: 'Starting at $200',
    },
    {
      icon: Droplets,
      title: 'Restroom Sanitization',
      description: 'Professional sanitization and disinfection of restroom facilities.',
      included: [
        'Toilet cleaning and disinfection',
        'Sink and counter sanitization',
        'Mirror cleaning',
        'Floor mopping and disinfection',
        'Restocking supplies',
        'Odor elimination',
      ],
      notIncluded: [
        'Plumbing repairs',
        'Tile replacement',
        'Grout restoration',
      ],
      pricing: 'Custom pricing',
    },
    {
      icon: Trash2,
      title: 'Custom Cleaning Plans',
      description: 'Tailored cleaning solutions designed specifically for your unique needs.',
      included: [
        'Personalized service selection',
        'Flexible scheduling',
        'Specialized equipment if needed',
        'Dedicated cleaning team',
        'Regular quality checks',
        'Priority booking',
      ],
      notIncluded: [
        'Services outside scope of agreement',
        'Emergency services without notice',
        'Specialized certifications required',
      ],
      pricing: 'Contact for quote',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-gray-100 max-w-3xl">
            Comprehensive cleaning solutions tailored to your needs. Professional, reliable, and always thorough.
          </p>
        </div>
      </div>

      {/* Services */}
      <div className="container-custom py-16">
        <div className="space-y-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <div className="p-8">
                  <div className="flex items-start space-x-4 mb-6">
                    <div className="bg-primary/10 p-4 rounded-xl flex-shrink-0">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                        {service.title}
                      </h2>
                      <p className="text-gray-600 text-lg">
                        {service.description}
                      </p>
                    </div>
                    <div className="hidden md:block text-right">
                      <p className="text-sm text-gray-600 mb-1">Starting at</p>
                      <p className="text-2xl font-bold text-primary">{service.pricing}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* What's Included */}
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                        <CheckCircle2 className="w-5 h-5 text-green-600 mr-2" />
                        What's Included
                      </h3>
                      <ul className="space-y-2">
                        {service.included.map((item, idx) => (
                          <li key={idx} className="flex items-start text-gray-700">
                            <span className="w-2 h-2 bg-green-600 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* What's Not Included */}
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                        <XCircle className="w-5 h-5 text-gray-400 mr-2" />
                        Not Included
                      </h3>
                      <ul className="space-y-2">
                        {service.notIncluded.map((item, idx) => (
                          <li key={idx} className="flex items-start text-gray-600">
                            <span className="w-2 h-2 bg-gray-400 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 md:hidden">
                    <p className="text-sm text-gray-600 mb-1">Starting at</p>
                    <p className="text-2xl font-bold text-primary">{service.pricing}</p>
                  </div>

                  <div className="mt-6">
                    <a
                      href="#estimator"
                      className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
                    >
                      Get Quote for This Service
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-primary to-primary-dark text-white rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Don't See What You Need?
          </h2>
          <p className="text-xl mb-8 text-gray-100">
            We offer custom cleaning solutions tailored to your specific requirements.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105"
          >
            Contact Us for Custom Solutions
          </a>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
