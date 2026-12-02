import { SectionCatalogBlock, SectionCatalogBlockProps } from '@ds/site-section';
import { useState } from 'react';

export function CatalogExample({ categories, selectedCategory, onCategorySelect, ...props }: SectionCatalogBlockProps) {
  const [categoryId, setCategoryId] = useState(categories.find(category => !category.disabled)?.id);
  const category = selectedCategory ?? categories.find(item => item.id === categoryId);

  return (
    <SectionCatalogBlock
      {...props}
      categories={categories}
      selectedCategory={category}
      onCategorySelect={id => {
        setCategoryId(id);
        onCategorySelect?.(id);
      }}
    />
  );
}
