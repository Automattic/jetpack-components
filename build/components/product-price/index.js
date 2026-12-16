import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/*
 * External dependencies
 */
import { formatCurrency } from '@automattic/number-formatters';
import { __, sprintf } from '@wordpress/i18n';
import clsx from 'clsx';
/*
 * Internal dependencies
 */
import Text from '../text/index.js';
import { Price } from './price.js';
import { getDiscountPercentage, getPriceDescription, getProductPrice } from './pricing.js';
import styles from './style.module.scss';
/**
 * React component to render the price.
 *
 * @param {ProductPriceProps} props - Component props.
 * @return {ReactNode} Price react component.
 */
const ProductPrice = ({ pricing, price, offPrice, discountPercentage, currency = '', showNotOffPrice = true, hideDiscountLabel = true, promoLabel = '', legend, isNotConvenientPrice = false, hidePriceFraction = false, children, variant = 'default', }) => {
    let firstYear = true;
    if (pricing) {
        const display = getProductPrice(pricing);
        ({ price, offPrice, discountPercentage, firstYear } = display);
        currency = pricing.currencyCode;
        if (variant === 'simple' && firstYear && offPrice != null && !showNotOffPrice) {
            legend ??= sprintf(
            // translators: %s is the annual renewal price.
            __('/month for the first year, billed yearly, then %s/year', 'jetpack-components'), formatCurrency(pricing.fullPrice, currency));
        }
        else if (variant !== 'simple' || !firstYear || !discountPercentage) {
            legend ??= getPriceDescription(pricing, display);
        }
    }
    const currentPrice = offPrice ?? price;
    if (currentPrice == null || !currency) {
        return null;
    }
    legend ??= __('/month, paid yearly', 'jetpack-components');
    const discount = discountPercentage ?? getDiscountPercentage(price, offPrice);
    showNotOffPrice = showNotOffPrice && offPrice != null && (variant !== 'simple' || firstYear);
    const discountElt = discount > 0 &&
        (variant === 'simple'
            ? sprintf(
            // translators: %d is the discount percentage.
            __('%d%% off the first year', 'jetpack-components'), discount)
            : sprintf(
            // translators: %d is the discount percentage.
            __('%d%% off', 'jetpack-components'), discount));
    if (variant === 'simple') {
        return (_jsxs("div", { className: styles.simple, children: [_jsxs("div", { className: styles.currentPrice, children: [_jsx(Price, { value: currentPrice, currency: currency, isOff: !isNotConvenientPrice, hidePriceFraction: hidePriceFraction, inline: true }), _jsx("div", { children: legend })] }), showNotOffPrice && price != null && (_jsxs("div", { className: styles.originalPrice, children: [_jsx(Price, { value: price, currency: currency, isOff: false, hidePriceFraction: hidePriceFraction, inline: true }), _jsx("div", { children: discountElt })] }))] }));
    }
    return (_jsxs(_Fragment, { children: [_jsx("div", { className: styles.container, children: _jsxs("div", { className: clsx(styles['price-container'], 'product-price_container'), children: [_jsx(Price, { value: currentPrice, currency: currency, isOff: !isNotConvenientPrice, hidePriceFraction: hidePriceFraction }), showNotOffPrice && price != null && (_jsx(Price, { value: price, currency: currency, isOff: false, hidePriceFraction: hidePriceFraction })), !hideDiscountLabel && discountElt && (_jsx(Text, { className: clsx(styles['promo-label'], 'product-price_promo_label'), children: discountElt }))] }) }), _jsxs("div", { className: styles.footer, children: [children ? (children) : (_jsx(Text, { className: clsx(styles.legend, 'product-price_legend'), children: legend })), promoLabel && (_jsx(Text, { className: clsx(styles['promo-label'], 'product-price_promo_label'), children: promoLabel }))] })] }));
};
export default ProductPrice;
export * from './price.js';
export { getProductPrice, getPriceDescription } from './pricing.js';
