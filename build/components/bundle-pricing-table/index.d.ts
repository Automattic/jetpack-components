import type { ReactElement, ReactNode } from 'react';
export { BundleCardHeader, BundlePricingHeader } from './header.tsx';
export { getSocialConfig } from './social.ts';
export { ComparisonPrice, getPriceDescription } from './comparison-price.tsx';
type Tier = {
    included: boolean;
    label?: string;
};
type Feature = {
    name: string;
    tooltipInfo?: ReactNode;
    free?: Tier;
    paid?: Tier;
};
type BundlePricingTableProps = {
    title: string;
    headerLogo?: ReactNode;
    features: Feature[];
    isLoading: boolean;
    bundleFeatures?: string[];
    freeHeader?: ReactElement;
    productHeader: ReactElement;
    bundleHeader?: ReactElement | null;
};
/**
 * Compare standalone plans alongside the bundle's own catalog features.
 *
 * @param props                - Pricing controls and feature lists.
 * @param props.title          - Product description.
 * @param props.headerLogo     - Product logo.
 * @param props.features       - Standalone feature rows.
 * @param props.isLoading      - Whether the offer is resolving.
 * @param props.bundleFeatures - Bundle checklist.
 * @param props.freeHeader     - Free plan controls.
 * @param props.productHeader  - Paid plan controls.
 * @param props.bundleHeader   - Bundle controls.
 * @return The plan comparison.
 */
export declare function BundlePricingTable({ title, headerLogo, features, isLoading, bundleFeatures, freeHeader, productHeader, bundleHeader, }: BundlePricingTableProps): import("react").JSX.Element;
