// Storage utility for managing pricing settings in localStorage

const STORAGE_KEY = 'ym_pricing_settings';
// Read admin password from Vite env var
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || '';

export const defaultPricingSettings = {
  baseRates: {
    perSquareFoot: 0.10,
    perBedroom: 25,
    perBathroom: 20,
  },
  serviceTypes: {
    standard: { multiplier: 1.0, name: 'Standard Cleaning' },
    deep: { multiplier: 1.5, name: 'Deep Cleaning' },
    moveInOut: { multiplier: 1.8, name: 'Move In/Out Cleaning' },
    postConstruction: { multiplier: 2.0, name: 'Post Construction Cleanup' },
  },
  frequencyDiscounts: {
    oneTime: 0,
    weekly: 0.15,
    biWeekly: 0.10,
    monthly: 0.05,
  },
  addOns: {
    windows: 50,
    carpet: 75,
    appliances: 40,
    laundry: 30,
  },
  minimumCharge: 100,
  travelFeePerMile: 2,
};

export const getPricingSettings = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading pricing settings:', error);
  }
  return defaultPricingSettings;
};

export const savePricingSettings = (settings) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    return true;
  } catch (error) {
    console.error('Error saving pricing settings:', error);
    return false;
  }
};

export const resetPricingSettings = () => {
  return savePricingSettings(defaultPricingSettings);
};

export const verifyAdminPassword = (password) => {
  return password === ADMIN_PASSWORD;
};

export const exportSettings = () => {
  const settings = getPricingSettings();
  const dataStr = JSON.stringify(settings, null, 2);
  const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
  
  const exportFileDefaultName = 'ym-pricing-settings.json';
  
  const linkElement = document.createElement('a');
  linkElement.setAttribute('href', dataUri);
  linkElement.setAttribute('download', exportFileDefaultName);
  linkElement.click();
};

export const importSettings = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const settings = JSON.parse(e.target.result);
        savePricingSettings(settings);
        resolve(settings);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = reject;
    reader.readAsText(file);
  });
};
