// Flat list for dropdowns: each main category, followed by its sub-categories
// labelled "Main › Sub". Takes the flat list from the admin categories API.
export function categoryOptions(categories = []) {
  return categories
    .filter((category) => !category.parentId)
    .flatMap((main) => [
      { id: main.id, label: main.displayName },
      ...categories
        .filter((category) => category.parentId === main.id)
        .map((sub) => ({ id: sub.id, label: `${main.displayName} › ${sub.displayName}` })),
    ]);
}

// "Main › Sub" for a product's category (the product API includes the parent).
export function categoryLabel(category) {
  if (!category) return "";
  return category.parent ? `${category.parent.displayName} › ${category.displayName}` : category.displayName;
}
