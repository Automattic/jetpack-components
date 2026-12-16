import { jsx as _jsx } from "react/jsx-runtime";
import ProductPrice from '../product-price/index.js';
export { getPriceDescription } from '../product-price/pricing.js';
/**
 * Render the compact price used in comparison headers.
 *
 * @param props         - Price options.
 * @param props.pricing - Catalog pricing for the selected term.
 * @return Price and billing description.
 */
export function ComparisonPrice({ pricing }) {
    return _jsx(ProductPrice, { pricing: pricing, hidePriceFraction: true, variant: "simple" });
}
