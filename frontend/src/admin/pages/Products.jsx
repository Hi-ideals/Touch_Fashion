import { useEffect, useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Search, FileSpreadsheet } from "lucide-react";
import AdminPageHeader from "../components/AdminPageHeader";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import FormField from "../components/FormField";
import ImageUploadField from "../components/ImageUploadField";
import ProductGallery from "../components/ProductGallery";
import BulkImportModal from "../components/BulkImportModal";
import ImageLightbox from "../components/ImageLightbox";
import Pagination from "../components/Pagination";
import { productsApi, categoriesApi } from "../../api/admin";
import { productFormSchema } from "../schemas";
import { imageUrl } from "../../api/client";
import { categoryOptions, categoryLabel } from "../../lib/categoryOptions";

function ProductForm({ item, categories, onSubmit, onCancel, saving, serverError }) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productFormSchema),
    defaultValues: item
      ? { ...item, categoryId: item.categoryId }
      : { isActive: true, sortOrder: 0, categoryId: categories?.[0]?.id },
  });

  const [images, setImages] = useState(item?.images || []);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <FormField label="Category *" error={errors.categoryId} full>
        <select {...register("categoryId")} className="form-input">
          {categories?.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </FormField>
      <FormField label="Name *" error={errors.name} full>
        <input {...register("name")} className="form-input" />
      </FormField>
      <FormField label="Slug *" error={errors.slug} full hint="used in the product URL">
        <input {...register("slug")} className="form-input" />
      </FormField>
      <FormField label="Main Image *" error={errors.img} full>
        <ImageUploadField value={watch("img")} onChange={(v) => setValue("img", v, { shouldValidate: true })} />
      </FormField>
      <FormField label="Description" error={errors.description} full>
        <textarea {...register("description")} rows={3} className="form-input" />
      </FormField>
      <FormField label="Min. Order Qty" error={errors.minOrderQty} hint="e.g. 300 pieces">
        <input {...register("minOrderQty")} className="form-input" />
      </FormField>
      <FormField label="Delivery Time" error={errors.deliveryDays} hint="e.g. 20-25 working days">
        <input {...register("deliveryDays")} className="form-input" />
      </FormField>
      <FormField label="Sort Order" error={errors.sortOrder}>
        <input type="number" {...register("sortOrder")} className="form-input" />
      </FormField>
      <FormField>
        <label className="mt-7 flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" {...register("isActive")} className="h-4 w-4 rounded border-gray-300" />
          Active (visible on the site)
        </label>
      </FormField>

      {item?.id && (
        <div className="sm:col-span-2">
          <ProductGallery productId={item.id} images={images} onChange={setImages} />
        </div>
      )}

      {serverError && <p className="sm:col-span-2 text-sm text-red-600">{serverError}</p>}

      <div className="flex justify-end gap-2 sm:col-span-2">
        <button type="button" onClick={onCancel} className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
          Cancel
        </button>
        <button type="submit" disabled={saving} className="rounded-lg bg-gradient-to-r from-brand-600 to-brand-700 px-4 py-2 text-sm font-semibold text-white shadow-md hover:shadow-lg disabled:opacity-60">
          {saving ? "Saving..." : "Save"}
        </button>
      </div>
    </form>
  );
}

const PAGE_SIZE = 50;

export default function Products() {
  const queryClient = useQueryClient();
  const [categoryFilter, setCategoryFilter] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [modalItem, setModalItem] = useState(undefined);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [serverError, setServerError] = useState("");
  const [loadingEdit, setLoadingEdit] = useState(false);
  const [bulkImportOpen, setBulkImportOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);

  const { data: categoryList } = useQuery({ queryKey: ["admin", "categories"], queryFn: categoriesApi.list });
  const categories = useMemo(() => categoryOptions(categoryList), [categoryList]);

  const { data: products, isLoading } = useQuery({
    queryKey: ["admin", "products", categoryFilter],
    queryFn: () => productsApi.list(categoryFilter ? { categoryId: categoryFilter } : undefined),
  });

  const filteredProducts = useMemo(() => {
    if (!products) return products;
    if (!search.trim()) return products;
    const q = search.trim().toLowerCase();
    return products.filter((p) => p.name.toLowerCase().includes(q));
  }, [products, search]);

  // Reset to page 1 whenever the filtered set changes shape (new category/search).
  useEffect(() => {
    setPage(1);
  }, [categoryFilter, search]);

  const totalPages = Math.max(1, Math.ceil((filteredProducts?.length || 0) / PAGE_SIZE));
  const pageProducts = useMemo(
    () => filteredProducts?.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filteredProducts, page]
  );

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["admin", "products"] });

  const createMutation = useMutation({
    mutationFn: productsApi.create,
    onSuccess: () => {
      invalidate();
      setModalItem(undefined);
    },
    onError: (err) => setServerError(err.response?.data?.error || "Failed to create product"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => productsApi.update(id, data),
    onSuccess: () => {
      invalidate();
      setModalItem(undefined);
    },
    onError: (err) => setServerError(err.response?.data?.error || "Failed to update product"),
  });

  const deleteMutation = useMutation({
    mutationFn: productsApi.remove,
    onSuccess: () => {
      invalidate();
      setDeleteTarget(null);
    },
    onError: (err) => {
      alert(err.response?.data?.error || "Failed to delete product");
      setDeleteTarget(null);
    },
  });

  const openEdit = async (row) => {
    setServerError("");
    setLoadingEdit(true);
    try {
      const full = await productsApi.getOne(row.id);
      setModalItem(full);
    } catch {
      alert("Failed to load product details");
    } finally {
      setLoadingEdit(false);
    }
  };

  const handleSubmit = (formData) => {
    setServerError("");
    if (modalItem) updateMutation.mutate({ id: modalItem.id, data: formData });
    else createMutation.mutate(formData);
  };

  return (
    <div>
      <AdminPageHeader
        title="Products"
        onAdd={() => setModalItem(null)}
        actions={
          <button
            onClick={() => setBulkImportOpen(true)}
            className="flex items-center gap-1.5 rounded-lg border border-accent-200 bg-white px-4 py-2.5 text-sm font-semibold text-accent-700 transition-colors hover:bg-accent-50"
          >
            <FileSpreadsheet size={16} /> Bulk Import
          </button>
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="form-input w-full sm:w-72"
        >
          <option value="">All categories</option>
          {categories?.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
        <div className="relative w-full sm:max-w-xs">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name..."
            className="form-input !pl-9"
          />
        </div>
        {products && (
          <span className="text-sm text-gray-500">
            Showing {pageProducts.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}-
            {(page - 1) * PAGE_SIZE + pageProducts.length} of {filteredProducts.length}
          </span>
        )}
      </div>

      <DataTable
        isLoading={isLoading || loadingEdit}
        rows={pageProducts}
        onEdit={openEdit}
        onDelete={setDeleteTarget}
        maxHeight="65vh"
        columns={[
          {
            key: "img",
            label: "",
            render: (row) => (
              <button
                type="button"
                onClick={() => setPreviewImage({ src: imageUrl(row.img), alt: row.name })}
                className="block h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-100 transition-all hover:scale-105 hover:shadow-md"
                aria-label={`View ${row.name} image`}
              >
                <img src={imageUrl(row.img)} alt="" className="h-full w-full object-cover" />
              </button>
            ),
          },
          { key: "name", label: "Name", render: (row) => <span className="font-semibold text-gray-900">{row.name}</span> },
          { key: "category", label: "Category", render: (r) => <span className="text-accent-700">{categoryLabel(r.category)}</span> },
          { key: "minOrderQty", label: "Min. Order", render: (r) => <span className="font-semibold">{r.minOrderQty}</span> },
          {
            key: "isActive",
            label: "Status",
            render: (row) => (
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${row.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                {row.isActive ? "Active" : "Hidden"}
              </span>
            ),
          },
        ]}
      />

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />

      <Modal open={modalItem !== undefined} onClose={() => setModalItem(undefined)} title={modalItem ? "Edit Product" : "Add Product"} wide>
        <ProductForm
          key={modalItem?.id || "new"}
          item={modalItem}
          categories={categories}
          onSubmit={handleSubmit}
          onCancel={() => setModalItem(undefined)}
          saving={createMutation.isPending || updateMutation.isPending}
          serverError={serverError}
        />
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        message={`Delete "${deleteTarget?.name}"? This cannot be undone.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => deleteMutation.mutate(deleteTarget.id)}
        confirming={deleteMutation.isPending}
      />

      <BulkImportModal
        open={bulkImportOpen}
        onClose={() => setBulkImportOpen(false)}
        onImported={invalidate}
      />

      <ImageLightbox
        src={previewImage?.src}
        alt={previewImage?.alt}
        onClose={() => setPreviewImage(null)}
      />
    </div>
  );
}
