import type { FieldErrors, UseFormRegister } from 'react-hook-form';

import FormField from '@/components/ui/FormField';
import type { ProductFormValues } from '@/features/products/schemas/productForm.schema';

interface ProductPricingFieldsProps {
  register: UseFormRegister<ProductFormValues>;
  errors: FieldErrors<ProductFormValues>;
  disabled: boolean;
  getInputClassName: (hasError: boolean) => string;
}

const ProductPricingFields = (props: ProductPricingFieldsProps) => {
  const { register, errors, disabled, getInputClassName } = props;

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
      <FormField
        id="product-price"
        label="Price ($)"
        required
        error={errors.price?.message}
      >
        <input
          id="product-price"
          type="number"
          step="0.01"
          min="0"
          placeholder="49.99"
          aria-invalid={Boolean(errors.price)}
          aria-describedby={errors.price ? 'product-price-error' : undefined}
          disabled={disabled}
          className={getInputClassName(Boolean(errors.price))}
          {...register('price', { valueAsNumber: true })}
        />
      </FormField>

      <FormField
        id="product-discount"
        label="Discount (%)"
        required
        error={errors.discountPercentage?.message}
      >
        <input
          id="product-discount"
          type="number"
          step="0.1"
          min="0"
          max="99"
          placeholder="0"
          aria-invalid={Boolean(errors.discountPercentage)}
          aria-describedby={
            errors.discountPercentage ? 'product-discount-error' : undefined
          }
          disabled={disabled}
          className={getInputClassName(Boolean(errors.discountPercentage))}
          {...register('discountPercentage', { valueAsNumber: true })}
        />
      </FormField>

      <FormField
        id="product-stock"
        label="Stock"
        required
        error={errors.stock?.message}
      >
        <input
          id="product-stock"
          type="number"
          step="1"
          min="0"
          placeholder="25"
          aria-invalid={Boolean(errors.stock)}
          aria-describedby={errors.stock ? 'product-stock-error' : undefined}
          disabled={disabled}
          className={getInputClassName(Boolean(errors.stock))}
          {...register('stock', { valueAsNumber: true })}
        />
      </FormField>
    </div>
  );
};

export default ProductPricingFields;
