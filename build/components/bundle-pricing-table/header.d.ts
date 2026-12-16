import type { PropsWithChildren } from 'react';
/**
 * The "Popular upgrade" bar on top of a bundle upsell card and its loading placeholder.
 *
 * @return {object} BundleCardHeader component.
 */
export declare function BundleCardHeader(): import("react").JSX.Element;
/**
 * Align the bundle banner and purchase controls with the other plans.
 *
 * @param {object}  props             - Component props.
 * @param {object}  props.children    - Pricing header.
 * @param {boolean} [props.isLoading] - Whether pricing is loading.
 * @return {React.JSX.Element} The bundle header.
 */
export declare function BundlePricingHeader({ children, isLoading, }: PropsWithChildren<{
    isLoading?: boolean;
}>): import("react").JSX.Element;
