import type { ProductPriceProps } from './types.ts';
import type { FC } from 'react';
/**
 * React component to render the price.
 *
 * @param {ProductPriceProps} props - Component props.
 * @return {ReactNode} Price react component.
 */
declare const ProductPrice: FC<ProductPriceProps>;
export default ProductPrice;
export * from './price.tsx';
export { getProductPrice, getPriceDescription } from './pricing.ts';
