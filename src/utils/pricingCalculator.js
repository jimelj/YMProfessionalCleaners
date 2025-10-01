// Pricing calculator logic

export const calculateCleaningCost = (inputs, settings) => {
  const {
    squareFeet = 0,
    bedrooms = 0,
    bathrooms = 0,
    serviceType = 'standard',
    frequency = 'oneTime',
    addOns = [],
  } = inputs;

  const {
    baseRates,
    serviceTypes,
    frequencyDiscounts,
    addOns: addOnPrices,
    minimumCharge,
  } = settings;

  // Calculate base cost
  const sqFtCost = squareFeet * baseRates.perSquareFoot;
  const bedroomCost = bedrooms * baseRates.perBedroom;
  const bathroomCost = bathrooms * baseRates.perBathroom;
  
  let baseCost = sqFtCost + bedroomCost + bathroomCost;

  // Apply service type multiplier
  const serviceMultiplier = serviceTypes[serviceType]?.multiplier || 1.0;
  let serviceCost = baseCost * serviceMultiplier;

  // Apply frequency discount
  const discount = frequencyDiscounts[frequency] || 0;
  const discountAmount = serviceCost * discount;
  const costAfterDiscount = serviceCost - discountAmount;

  // Calculate add-ons
  let addOnTotal = 0;
  const addOnDetails = [];
  
  addOns.forEach(addOn => {
    const price = addOnPrices[addOn] || 0;
    if (price > 0) {
      addOnTotal += price;
      addOnDetails.push({
        name: formatAddOnName(addOn),
        price: price,
      });
    }
  });

  // Calculate final total
  let finalTotal = costAfterDiscount + addOnTotal;
  
  // Apply minimum charge
  if (finalTotal < minimumCharge) {
    finalTotal = minimumCharge;
  }

  return {
    breakdown: {
      squareFeet: {
        amount: squareFeet,
        rate: baseRates.perSquareFoot,
        cost: sqFtCost,
      },
      bedrooms: {
        amount: bedrooms,
        rate: baseRates.perBedroom,
        cost: bedroomCost,
      },
      bathrooms: {
        amount: bathrooms,
        rate: baseRates.perBathroom,
        cost: bathroomCost,
      },
      baseCost: baseCost,
      serviceType: serviceTypes[serviceType]?.name || 'Standard Cleaning',
      serviceMultiplier: serviceMultiplier,
      serviceCost: serviceCost,
      frequency: formatFrequency(frequency),
      discount: discount,
      discountAmount: discountAmount,
      costAfterDiscount: costAfterDiscount,
      addOns: addOnDetails,
      addOnTotal: addOnTotal,
      subtotal: costAfterDiscount + addOnTotal,
      minimumCharge: minimumCharge,
    },
    total: finalTotal,
  };
};

const formatAddOnName = (addOn) => {
  const names = {
    windows: 'Window Cleaning',
    carpet: 'Carpet Cleaning',
    appliances: 'Appliance Cleaning',
    laundry: 'Laundry Service',
  };
  return names[addOn] || addOn;
};

const formatFrequency = (frequency) => {
  const names = {
    oneTime: 'One-Time',
    weekly: 'Weekly',
    biWeekly: 'Bi-Weekly',
    monthly: 'Monthly',
  };
  return names[frequency] || frequency;
};
