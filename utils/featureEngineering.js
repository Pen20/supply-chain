export function createEngineeredFeatures(data) {
  const requiredFields = [
    "Price",
    "Shipping costs",
    "Order quantities",
    "Defect rates",
    "Shipping times",
    "Stock levels",
    "Product type",
    "Shipping carriers",
    "Transportation modes",
  ];

  const missingFields = requiredFields.filter((field) => !(field in data));
  if (missingFields.length > 0) {
    throw new Error(`Missing required fields: ${missingFields.join(", ")}`);
  }

  // Destructure data
  const {
    Price,
    "Shipping costs": Shipping_costs,
    "Order quantities": Order_quantities,
    "Defect rates": Defect_rates,
    "Shipping times": Shipping_times,
    "Stock levels": Stock_levels,
    "Product type": Product_type,
    "Shipping carriers": Shipping_carriers,
    "Transportation modes": Transportation_modes,
  } = data;

  // Calculated features
  const Cost_to_price_ratio = Shipping_costs / (Price || 1);
  const Defect_adjusted_demand = Order_quantities * (1 - Defect_rates);
  const Cost_per_unit_sold = Shipping_costs / (Order_quantities + 1e-5); // Avoid div by zero

  return {
    "Product type": Product_type,
    Price,
    "Order quantities": Order_quantities,
    "Stock levels": Stock_levels,
    "Shipping times": Shipping_times,
    "Shipping carriers": Shipping_carriers,
    "Shipping costs": Shipping_costs,
    "Defect rates": Defect_rates,
    "Transportation modes": Transportation_modes,
    Cost_to_price_ratio,
    Defect_adjusted_demand,
    Cost_per_unit_sold,
  };
}
