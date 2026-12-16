import type { ProductPricing } from '../product-price/types.ts';
export { getPriceDescription } from '../product-price/pricing.ts';
/**
 * Render the compact price used in comparison headers.
 *
 * @param props         - Price options.
 * @param props.pricing - Catalog pricing for the selected term.
 * @return Price and billing description.
 */
export declare function ComparisonPrice({ pricing }: {
    pricing: ProductPricing;
}): import("react").JSX.Element;
