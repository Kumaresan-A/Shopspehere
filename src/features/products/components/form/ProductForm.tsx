import { useMemo } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Save } from 'lucide-react';

import FormField from '@/components/ui/FormField';
import { useCategories } from '@/features/products/hooks/useCategories';
import {
  productFormSchema,
  type ProductFormValues,
} from '@/features/products/schemas/productForm.schema';
import { formatCategoryLabel } from '@/features/products/utils/productQueryParams';
import ProductPricingFields from './ProductPricingFields';
import ProductThumbnailPreview from './ProductThumbnailPreview';

interface ProductFormProps {
  mode: 'create' | 'edit';
  defaultValues: ProductFormValues;
  isSubmitting: boolean;
  onSubmit: (values: ProductFormValues) => void;
  onCancel: () => void;
}

const INPUT_BASE_CLASS =
  'w-full rounded-lg border bg-white px-3.5 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 dark:bg-gray-950 dark:text-gray-100';

const getInputClassName = (hasError: boolean) =>
  `${INPUT_BASE_CLASS} ${
    hasError
      ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20 dark:border-red-500'
      : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500/20 dark:border-gray-700'
  }`;

const ProductForm = (props: ProductFormProps) => {
  const { mode, defaultValues, isSubmitting, onSubmit, onCancel } = props;

  const { data: categories = [], isPending: isCategoriesLoading } = useCategories();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting: isFormSubmitting },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues,
  });

  const watchedThumbnail = useWatch({ control, name: 'thumbnail' });

  const handleFormSubmit = (values: ProductFormValues) => {
    if (isSubmitting || isFormSubmitting) return;
    onSubmit(values);
  };

  const categoryOptions = useMemo(() => {
    if (
      defaultValues.category &&
      !categories.includes(defaultValues.category)
    ) {
      return [defaultValues.category, ...categories];
    }
    return categories;
  }, [categories, defaultValues.category]);

  const isBusy = isSubmitting || isFormSubmitting;
  const submitLabel =
    mode === 'create'
      ? isBusy
        ? 'Creating Product...'
        : 'Create Product'
      : isBusy
        ? 'Saving Changes...'
        : 'Save Changes';

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      noValidate
      className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <FormField
            id="product-title"
            label="Product Title"
            required
            error={errors.title?.message}
          >
            <input
              id="product-title"
              type="text"
              placeholder="e.g. Wireless Noise-Canceling Headphones"
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? 'product-title-error' : undefined}
              disabled={isBusy}
              className={getInputClassName(Boolean(errors.title))}
              {...register('title')}
            />
          </FormField>

          <FormField
            id="product-description"
            label="Description"
            required
            error={errors.description?.message}
          >
            <textarea
              id="product-description"
              rows={4}
              placeholder="Describe the product features, materials, and highlights..."
              aria-invalid={Boolean(errors.description)}
              aria-describedby={
                errors.description ? 'product-description-error' : undefined
              }
              disabled={isBusy}
              className={getInputClassName(Boolean(errors.description))}
              {...register('description')}
            />
          </FormField>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FormField
              id="product-category"
              label="Category"
              required
              error={errors.category?.message}
            >
              <select
                id="product-category"
                aria-invalid={Boolean(errors.category)}
                aria-describedby={
                  errors.category ? 'product-category-error' : undefined
                }
                disabled={isBusy || isCategoriesLoading}
                className={getInputClassName(Boolean(errors.category))}
                {...register('category')}
              >
                <option value="">
                  {isCategoriesLoading
                    ? 'Loading categories...'
                    : 'Select a category'}
                </option>
                {categoryOptions.map((slug) => (
                  <option key={slug} value={slug}>
                    {formatCategoryLabel(slug)}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField
              id="product-brand"
              label="Brand"
              hint="Optional manufacturer or brand name"
              error={errors.brand?.message}
            >
              <input
                id="product-brand"
                type="text"
                placeholder="e.g. Sony, Apple, Nike"
                aria-invalid={Boolean(errors.brand)}
                aria-describedby={
                  errors.brand ? 'product-brand-error' : 'product-brand-hint'
                }
                disabled={isBusy}
                className={getInputClassName(Boolean(errors.brand))}
                {...register('brand')}
              />
            </FormField>
          </div>

          <ProductPricingFields
            register={register}
            errors={errors}
            disabled={isBusy}
            getInputClassName={getInputClassName}
          />

          <FormField
            id="product-thumbnail"
            label="Thumbnail Image URL"
            required
            hint="Direct HTTPS image link for product card and gallery"
            error={errors.thumbnail?.message}
          >
            <input
              id="product-thumbnail"
              type="url"
              placeholder="https://cdn.dummyjson.com/..."
              aria-invalid={Boolean(errors.thumbnail)}
              aria-describedby={
                errors.thumbnail
                  ? 'product-thumbnail-error'
                  : 'product-thumbnail-hint'
              }
              disabled={isBusy}
              className={getInputClassName(Boolean(errors.thumbnail))}
              {...register('thumbnail')}
            />
          </FormField>
        </div>

        <ProductThumbnailPreview
          key={(watchedThumbnail ?? '').trim()}
          thumbnailUrl={watchedThumbnail ?? ''}
        />
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-gray-200 pt-5 dark:border-gray-800 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          disabled={isBusy}
          className="inline-flex items-center justify-center rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isBusy}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isBusy ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="h-4 w-4" aria-hidden="true" />
          )}
          {submitLabel}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
