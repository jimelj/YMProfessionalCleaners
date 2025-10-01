import { Shield, Users, Leaf, Clock, Award, Heart } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: Shield,
      title: 'Licensed & Insured',
      description: 'Fully licensed and insured for your peace of mind. Your property is protected with every service.',
    },
    {
      icon: Users,
      title: 'Trained Professionals',
      description: 'Our team members are thoroughly vetted, trained, and committed to delivering exceptional results.',
    },
    {
      icon: Leaf,
      title: 'Eco-Friendly Products',
      description: 'We use environmentally safe cleaning products that are effective yet gentle on your space and the planet.',
    },
    {
      icon: Clock,
      title: 'Flexible Scheduling',
      description: 'We work around your schedule with convenient appointment times, including evenings and weekends.',
    },
    {
      icon: Award,
      title: 'Quality Guaranteed',
      description: '100% satisfaction guarantee. If you\'re not happy, we\'ll make it right at no additional cost.',
    },
    {
      icon: Heart,
      title: 'Customer Focused',
      description: 'Your satisfaction is our priority. We listen to your needs and deliver personalized cleaning solutions.',
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose YM Professional Cleaners?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We're more than just a cleaning service. We're your partner in maintaining a spotless, healthy environment.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
