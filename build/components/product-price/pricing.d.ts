import type { ProductPricing } from './types.ts';
/**
 * Prefer the catalog percentage when the offer reduces the price.
 *
 * @param before     - Regular amount.
 * @param after      - Discounted amount for the same interval.
 * @param percentage - Catalog percentage, when available.
 * @return Rounded discount percentage.
 */
export declare function getDiscountPercentage(before?: number, after?: number, percentage?: number | null): number;
/**
 * Resolve the monthly display amounts and the discount for the actual offer interval.
 *
 * @param pricing - Catalog entry for the selected term.
 * @return Display prices and billing interval.
 */
export declare function getProductPrice(pricing: ProductPricing): {
    price: number;
    termPrice: number;
    offPrice: number;
    discountPercentage: number;
    firstYear: boolean;
    introMonths: number;
    offerMonths: number;
};
/**
 * Describe the selected billing interval.
 *
 * @param pricing - Catalog entry for the selected term.
 * @param display - Validated offer and monthly prices.
 * @return Translated billing description.
 */
export declare function getPriceDescription(pricing: ProductPricing, display?: {
    price: number;
    termPrice: number;
    offPrice: number;
    discountPercentage: number;
    firstYear: boolean;
    introMonths: number;
    offerMonths: number;
}): import("@wordpress/i18n").TransformedText<"/month"> | import("@wordpress/i18n").TransformedText<"/month for the first year, billed yearly"> | import("@wordpress/i18n").TransformedText<"/month, paid every two years"> | import("@wordpress/i18n").TransformedText<"/month, paid yearly"> | import("@wordpress/i18n").TransformedText<"trial for the first month, then %s /month, billed yearly"> | import("@wordpress/i18n").TransformedText<"/month for %1$d month (%2$s), then %3$s" | "/month for %1$d months (%2$s), then %3$s">;
