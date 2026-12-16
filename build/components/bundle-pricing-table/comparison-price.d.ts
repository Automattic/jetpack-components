type ComparisonPricing = {
    fullPrice: number;
    discountPrice?: number;
    productTerm: string;
    currencyCode: string;
    fullPricePerMonth: number;
    discountPricePerMonth?: number;
    introductoryOffer?: {
        reason?: string;
        intervalUnit?: string;
        intervalCount?: number;
    } | null;
};
/**
 * Describe the selected billing interval.
 *
 * @param {object} pricing - Catalog pricing for the selected term.
 * @return {string} Billing description.
 */
export declare function getPriceDescription(pricing: ComparisonPricing): import("@wordpress/i18n").TransformedText<"/month"> | import("@wordpress/i18n").TransformedText<"/month, paid every two years"> | import("@wordpress/i18n").TransformedText<"/month, paid yearly"> | import("@wordpress/i18n").TransformedText<"trial for the first month, then $%s /month, billed yearly">;
/**
 * Render a comparison price using the full term amounts for the first-year discount.
 *
 * @param {object} props         - Price options.
 * @param {object} props.pricing - Catalog pricing for the selected term.
 * @return {object} Price and billing description.
 */
export declare function ComparisonPrice({ pricing }: {
    pricing: ComparisonPricing;
}): import("react").JSX.Element;
export {};
