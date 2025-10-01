import { Award, Heart, Shield, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-gray-100 max-w-3xl">
            Your trusted partner for professional cleaning services
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        {/* Company Story */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
              <p>
                YM Professional Cleaners was founded with a simple mission: to provide exceptional cleaning services that exceed our clients' expectations. We understand that a clean environment is essential for both productivity and well-being, whether it's your home or your business.
              </p>
              <p>
                With years of experience in the cleaning industry, we've built a reputation for reliability, attention to detail, and outstanding customer service. Our team takes pride in every job we complete, treating each space as if it were our own.
              </p>
              <p>
                What sets us apart is our commitment to using eco-friendly products, employing trained and vetted professionals, and maintaining the highest standards of quality. We're not just a cleaning service—we're your partner in creating and maintaining spotless, healthy environments.
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Excellence</h3>
              <p className="text-gray-600">
                We strive for perfection in every cleaning task, ensuring the highest quality results.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Care</h3>
              <p className="text-gray-600">
                We treat every space with the utmost care and respect, as if it were our own.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Trust</h3>
              <p className="text-gray-600">
                Licensed, insured, and background-checked professionals you can rely on.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Service</h3>
              <p className="text-gray-600">
                Customer satisfaction is our top priority. We're here to serve you.
              </p>
            </div>
          </div>
        </div>

        {/* Meet the Team */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Meet Our Team</h2>
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
              <div className="flex-shrink-0">
                <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center">
                  <Users className="w-16 h-16 text-primary" />
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Yessika B. Martinez</h3>
                <p className="text-lg text-primary font-semibold mb-4">Owner & Founder</p>
                <p className="text-gray-700 mb-4">
                  With a passion for cleanliness and a commitment to excellence, Yessika founded YM Professional Cleaners to provide top-tier cleaning services to the community. Her hands-on approach and dedication to customer satisfaction have made YM Professional Cleaners a trusted name in the industry.
                </p>
                <div className="space-y-2 text-gray-700">
                  <p><strong>Phone:</strong> <a href="tel:848-203-2488" className="text-primary hover:underline">848-203-2488</a></p>
                  <p><strong>Email:</strong> <a href="mailto:ymprofessionalcleaningsc@gmail.com" className="text-primary hover:underline break-all">ymprofessionalcleaningsc@gmail.com</a></p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Certifications & Insurance</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="p-6">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Licensed</h3>
                <p className="text-sm text-gray-600">Fully licensed to operate in our service areas</p>
              </div>
              <div className="p-6">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Insured</h3>
                <p className="text-sm text-gray-600">Comprehensive insurance coverage for your protection</p>
              </div>
              <div className="p-6">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Background Checked</h3>
                <p className="text-sm text-gray-600">All team members are thoroughly vetted</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 bg-gradient-to-r from-primary to-primary-dark text-white rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Experience the Difference?
          </h2>
          <p className="text-xl mb-8 text-gray-100">
            Join our growing family of satisfied customers today!
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105"
          >
            Get Your Free Estimate
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
