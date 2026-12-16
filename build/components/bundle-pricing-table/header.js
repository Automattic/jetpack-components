import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { __ } from '@wordpress/i18n';
import { Icon, starFilled } from '@wordpress/icons';
import { Text } from '@wordpress/ui';
import styles from './style.module.scss';
/**
 * The "Popular upgrade" bar on top of a bundle upsell card and its loading placeholder.
 *
 * @return {object} BundleCardHeader component.
 */
export function BundleCardHeader() {
    return (_jsxs("div", { className: styles['card-header'], children: [_jsx(Icon, { icon: starFilled, className: styles['product-bundle-icon'], size: 16 }), _jsx(Text, { variant: "body-sm", style: { margin: 0, color: 'inherit' }, render: _jsx("p", { children: __('Popular upgrade', 'jetpack-components') }) })] }));
}
/**
 * Align the bundle banner and purchase controls with the other plans.
 *
 * @param {object}  props             - Component props.
 * @param {object}  props.children    - Pricing header.
 * @param {boolean} [props.isLoading] - Whether pricing is loading.
 * @return {React.JSX.Element} The bundle header.
 */
export function BundlePricingHeader({ children, isLoading, }) {
    return (_jsxs("div", { className: styles['bundle-pricing-header'], "aria-busy": isLoading, children: [_jsx(BundleCardHeader, {}), children] }));
}
