import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useViewportMatch } from '@wordpress/compose';
import { __ } from '@wordpress/i18n';
import LoadingPlaceholder from '../loading-placeholder/index.js';
import PricingTable, { PricingTableColumn, PricingTableHeader, PricingTableItem, } from '../pricing-table/index.js';
import { BundlePricingHeader } from './header.js';
import styles from './style.module.scss';
export { BundleCardHeader, BundlePricingHeader } from './header.js';
export { getSocialConfig } from './social.js';
export { ComparisonPrice, getPriceDescription } from './comparison-price.js';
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
export function BundlePricingTable({ title, headerLogo, features, isLoading, bundleFeatures = [], freeHeader, productHeader, bundleHeader, }) {
    const showFeatureNames = useViewportMatch('xlarge');
    const included = __('Included', 'jetpack-components');
    // Fill the desktop grid to the longest column so the next price starts in the header row.
    const offers = isLoading ? features.map(() => '') : bundleFeatures;
    const rows = Array.from({ length: Math.max(features.length, offers.length) }, (_, index) => (showFeatureNames && features[index]) || { name: features[index]?.name ?? '' });
    const productColumn = (tier, header) => (_jsxs(PricingTableColumn, { primary: tier === 'paid', className: styles['pricing-column'], children: [header, (showFeatureNames && freeHeader ? rows : features).map((feature, index) => {
                if (!feature.name) {
                    return _jsx(PricingTableItem, { isIncluded: false, label: "" }, index);
                }
                const value = feature[tier];
                const isIncluded = value?.included ?? tier === 'paid';
                const label = value?.label ?? (isIncluded ? included : __('Not included', 'jetpack-components'));
                return (_jsx(PricingTableItem, { isIncluded: isIncluded, label: showFeatureNames || (value?.label && value.label !== included) ? (_jsxs(_Fragment, { children: [_jsxs("span", { className: "screen-reader-text", children: [feature.name, " "] }), label] })) : undefined, tooltipInfo: !showFeatureNames && feature.tooltipInfo }, index));
            })] }));
    return (_jsxs(PricingTable, { title: title, headerLogo: headerLogo, items: rows, breakpoint: "xlarge", children: [freeHeader && productColumn('free', freeHeader), productColumn('paid', productHeader), (isLoading || bundleHeader) && (_jsxs(PricingTableColumn, { className: styles['pricing-column'], children: [isLoading ? (_jsx(BundlePricingHeader, { isLoading: true, children: _jsxs(PricingTableHeader, { children: [_jsx(LoadingPlaceholder, { height: 40, width: "60%" }), _jsx(LoadingPlaceholder, { height: 32, width: "75%" }), _jsx(LoadingPlaceholder, { height: 42, width: "100%" })] }) })) : (bundleHeader), offers.map((feature, index) => (_jsx(PricingTableItem, { isIncluded: true, label: feature }, index)))] }))] }));
}
