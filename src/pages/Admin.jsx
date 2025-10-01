import { useState, useEffect } from 'react';
import { Lock, Save, RotateCcw, Download, Upload, LogOut } from 'lucide-react';
import { 
  getPricingSettings, 
  savePricingSettings, 
  resetPricingSettings,
  verifyAdminPassword,
  exportSettings,
  importSettings
} from '../utils/storage';

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [settings, setSettings] = useState(getPricingSettings());

  const handleLogin = (e) => {
    e.preventDefault();
    if (verifyAdminPassword(password)) {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Incorrect password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassword('');
  };

  const handleSave = () => {
    if (savePricingSettings(settings)) {
      setSuccess('Settings saved successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } else {
      setError('Failed to save settings');
    }
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all settings to defaults?')) {
      resetPricingSettings();
      setSettings(getPricingSettings());
      setSuccess('Settings reset to defaults!');
      setTimeout(() => setSuccess(''), 3000);
    }
  };

  const handleExport = () => {
    exportSettings();
    setSuccess('Settings exported!');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (file) {
      importSettings(file)
        .then((newSettings) => {
          setSettings(newSettings);
          setSuccess('Settings imported successfully!');
          setTimeout(() => setSuccess(''), 3000);
        })
        .catch(() => {
          setError('Failed to import settings');
        });
    }
  };

  const updateSetting = (path, value) => {
    const keys = path.split('.');
    const newSettings = { ...settings };
    let current = newSettings;
    
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    
    current[keys[keys.length - 1]] = parseFloat(value) || 0;
    setSettings(newSettings);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
          <div className="flex justify-center mb-6">
            <div className="bg-primary/10 p-4 rounded-full">
              <Lock className="w-12 h-12 text-primary" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">
            Admin Access
          </h2>
          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                placeholder="Enter admin password"
              />
            </div>
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}
            <button
              type="submit"
              className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
            >
              Access Admin Panel
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container-custom">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-gray-600 mt-1">Manage pricing settings for the cost estimator</p>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 text-gray-600 hover:text-primary transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>

          {/* Success/Error Messages */}
          {success && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg">
              {success}
            </div>
          )}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          {/* Base Rates */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Base Rates</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Per Square Foot ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={settings.baseRates.perSquareFoot}
                  onChange={(e) => updateSetting('baseRates.perSquareFoot', e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Per Bedroom ($)
                </label>
                <input
                  type="number"
                  step="1"
                  value={settings.baseRates.perBedroom}
                  onChange={(e) => updateSetting('baseRates.perBedroom', e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Per Bathroom ($)
                </label>
                <input
                  type="number"
                  step="1"
                  value={settings.baseRates.perBathroom}
                  onChange={(e) => updateSetting('baseRates.perBathroom', e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Service Type Multipliers */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Service Type Multipliers</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(settings.serviceTypes).map(([key, service]) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {service.name}
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={service.multiplier}
                    onChange={(e) => updateSetting(`serviceTypes.${key}.multiplier`, e.target.value)}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Frequency Discounts */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Frequency Discounts (%)</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Weekly
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={(settings.frequencyDiscounts.weekly * 100).toFixed(0)}
                  onChange={(e) => updateSetting('frequencyDiscounts.weekly', e.target.value / 100)}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bi-Weekly
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={(settings.frequencyDiscounts.biWeekly * 100).toFixed(0)}
                  onChange={(e) => updateSetting('frequencyDiscounts.biWeekly', e.target.value / 100)}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Monthly
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={(settings.frequencyDiscounts.monthly * 100).toFixed(0)}
                  onChange={(e) => updateSetting('frequencyDiscounts.monthly', e.target.value / 100)}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Add-on Prices */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Add-on Prices ($)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(settings.addOns).map(([key, price]) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </label>
                  <input
                    type="number"
                    step="1"
                    value={price}
                    onChange={(e) => updateSetting(`addOns.${key}`, e.target.value)}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Other Settings */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Other Settings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Charge ($)
                </label>
                <input
                  type="number"
                  step="1"
                  value={settings.minimumCharge}
                  onChange={(e) => updateSetting('minimumCharge', e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Travel Fee Per Mile ($)
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={settings.travelFeePerMile}
                  onChange={(e) => updateSetting('travelFeePerMile', e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <button
                onClick={handleSave}
                className="flex items-center justify-center space-x-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
              >
                <Save className="w-5 h-5" />
                <span>Save Changes</span>
              </button>
              <button
                onClick={handleReset}
                className="flex items-center justify-center space-x-2 bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Reset to Defaults</span>
              </button>
              <button
                onClick={handleExport}
                className="flex items-center justify-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                <Download className="w-5 h-5" />
                <span>Export Settings</span>
              </button>
              <label className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors cursor-pointer">
                <Upload className="w-5 h-5" />
                <span>Import Settings</span>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImport}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
