import { useState, useEffect } from 'react';
import { Calculator, ChevronDown, ChevronUp } from 'lucide-react';
import { calculateCleaningCost } from '../utils/pricingCalculator';
import { getPricingSettings } from '../utils/storage';

const CostEstimator = () => {
  const [settings, setSettings] = useState(getPricingSettings());
  const [showBreakdown, setShowBreakdown] = useState(false);
  
  const [formData, setFormData] = useState({
    propertyType: 'residential',
    squareFeet: '',
    bedrooms: '2',
    bathrooms: '1',
    serviceType: 'standard',
    frequency: 'oneTime',
    addOns: [],
  });

  const [estimate, setEstimate] = useState(null);

  useEffect(() => {
    calculateEstimate();
  }, [formData]);

  const calculateEstimate = () => {
    const inputs = {
      squareFeet: parseInt(formData.squareFeet) || 0,
      bedrooms: parseInt(formData.bedrooms) || 0,
      bathrooms: parseInt(formData.bathrooms) || 0,
      serviceType: formData.serviceType,
      frequency: formData.frequency,
      addOns: formData.addOns,
    };

    const result = calculateCleaningCost(inputs, settings);
    setEstimate(result);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAddOnToggle = (addOn) => {
    setFormData(prev => ({
      ...prev,
      addOns: prev.addOns.includes(addOn)
        ? prev.addOns.filter(a => a !== addOn)
        : [...prev.addOns, addOn]
    }));
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <section id="estimator" className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <Calculator className="w-8 h-8 text-primary" />
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Get Your Free Cleaning Estimate
            </h2>
            <p className="text-lg text-gray-600">
              Calculate an instant estimate for your cleaning needs
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
            {/* Property Type */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Property Type
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleInputChange('propertyType', 'residential')}
                  className={`p-4 rounded-lg border-2 font-medium transition-all ${
                    formData.propertyType === 'residential'
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-gray-200 text-gray-700 hover:border-primary/50'
                  }`}
                >
                  Residential
                </button>
                <button
                  onClick={() => handleInputChange('propertyType', 'commercial')}
                  className={`p-4 rounded-lg border-2 font-medium transition-all ${
                    formData.propertyType === 'commercial'
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-gray-200 text-gray-700 hover:border-primary/50'
                  }`}
                >
                  Commercial
                </button>
              </div>
            </div>

            {/* Property Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Square Feet
                </label>
                <input
                  type="number"
                  value={formData.squareFeet}
                  onChange={(e) => handleInputChange('squareFeet', e.target.value)}
                  placeholder="1000"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Bedrooms
                </label>
                <select
                  value={formData.bedrooms}
                  onChange={(e) => handleInputChange('bedrooms', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors appearance-none bg-white"
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Bathrooms
                </label>
                <select
                  value={formData.bathrooms}
                  onChange={(e) => handleInputChange('bathrooms', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors appearance-none bg-white"
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4+</option>
                </select>
              </div>
            </div>

            {/* Service Type */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Service Type
              </label>
              <select
                value={formData.serviceType}
                onChange={(e) => handleInputChange('serviceType', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors appearance-none bg-white"
              >
                {Object.entries(settings.serviceTypes).map(([key, service]) => (
                  <option key={key} value={key}>
                    {service.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Frequency */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Frequency
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { value: 'oneTime', label: 'One-Time', discount: 0 },
                  { value: 'weekly', label: 'Weekly', discount: settings.frequencyDiscounts.weekly },
                  { value: 'biWeekly', label: 'Bi-Weekly', discount: settings.frequencyDiscounts.biWeekly },
                  { value: 'monthly', label: 'Monthly', discount: settings.frequencyDiscounts.monthly },
                ].map((freq) => (
                  <button
                    key={freq.value}
                    onClick={() => handleInputChange('frequency', freq.value)}
                    className={`p-3 rounded-lg border-2 font-medium transition-all text-center ${
                      formData.frequency === freq.value
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-gray-200 text-gray-700 hover:border-primary/50'
                    }`}
                  >
                    <div>{freq.label}</div>
                    {freq.discount > 0 && (
                      <div className="text-xs text-green-600 font-semibold mt-1">
                        Save {(freq.discount * 100).toFixed(0)}%
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Add-ons */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Add-ons (Optional)
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {Object.entries(settings.addOns).map(([key, price]) => (
                  <label
                    key={key}
                    className="flex items-center space-x-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary/50 transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={formData.addOns.includes(key)}
                      onChange={() => handleAddOnToggle(key)}
                      className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
                    />
                    <span className="flex-1 font-medium text-gray-700 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <span className="font-semibold text-primary">
                      +{formatCurrency(price)}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Estimate Display */}
            {estimate && (
              <div className="border-t-2 border-gray-200 pt-6">
                <div className="bg-primary/5 rounded-xl p-6 mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg font-semibold text-gray-700">
                      Estimated Total
                    </span>
                    <span className="text-4xl font-bold text-primary">
                      {formatCurrency(estimate.total)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 text-right">
                    {estimate.breakdown.frequency} Service
                  </p>
                </div>

                {/* Breakdown Toggle */}
                <button
                  onClick={() => setShowBreakdown(!showBreakdown)}
                  className="flex items-center justify-center space-x-2 w-full text-primary font-medium hover:text-primary-dark transition-colors mb-4"
                >
                  <span>View Detailed Breakdown</span>
                  {showBreakdown ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>

                {/* Detailed Breakdown */}
                {showBreakdown && (
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm mb-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Square Feet ({estimate.breakdown.squareFeet.amount} × ${estimate.breakdown.squareFeet.rate})</span>
                      <span className="font-medium">{formatCurrency(estimate.breakdown.squareFeet.cost)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Bedrooms ({estimate.breakdown.bedrooms.amount} × ${estimate.breakdown.bedrooms.rate})</span>
                      <span className="font-medium">{formatCurrency(estimate.breakdown.bedrooms.cost)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Bathrooms ({estimate.breakdown.bathrooms.amount} × ${estimate.breakdown.bathrooms.rate})</span>
                      <span className="font-medium">{formatCurrency(estimate.breakdown.bathrooms.cost)}</span>
                    </div>
                    <div className="border-t border-gray-300 pt-2 flex justify-between">
                      <span className="text-gray-600">Base Cost</span>
                      <span className="font-medium">{formatCurrency(estimate.breakdown.baseCost)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">{estimate.breakdown.serviceType} (×{estimate.breakdown.serviceMultiplier})</span>
                      <span className="font-medium">{formatCurrency(estimate.breakdown.serviceCost)}</span>
                    </div>
                    {estimate.breakdown.discount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>{estimate.breakdown.frequency} Discount ({(estimate.breakdown.discount * 100).toFixed(0)}%)</span>
                        <span className="font-medium">-{formatCurrency(estimate.breakdown.discountAmount)}</span>
                      </div>
                    )}
                    {estimate.breakdown.addOns.length > 0 && (
                      <>
                        <div className="border-t border-gray-300 pt-2">
                          <span className="text-gray-700 font-medium">Add-ons:</span>
                        </div>
                        {estimate.breakdown.addOns.map((addOn, index) => (
                          <div key={index} className="flex justify-between pl-4">
                            <span className="text-gray-600">{addOn.name}</span>
                            <span className="font-medium">{formatCurrency(addOn.price)}</span>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                )}

                <p className="text-xs text-gray-500 text-center mb-4">
                  * Final price may vary based on property condition and specific requirements
                </p>

                <a
                  href="/contact"
                  className="block w-full bg-primary text-white text-center px-6 py-4 rounded-lg font-bold text-lg hover:bg-primary-dark transition-all transform hover:scale-105"
                >
                  Request Formal Quote
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CostEstimator;
