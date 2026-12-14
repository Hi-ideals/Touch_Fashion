import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import AdminPageHeader from "../components/AdminPageHeader";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import FormField from "../components/FormField";
import { usersApi } from "../../api/admin";
import { useAuth } from "../../context/AuthContext";

const ROLES = ["EDITOR", "ADMIN", "SUPER_ADMIN"];

const createSchema = z.object({
  name: z.string().trim().min(1, "Required"),
  email: z.string().trim().email("Invalid email"),
  password: z.string().min(8, "At least 8 characters"),
  role: z.enum(ROLES),
});

const editSchema = z.object({
  name: z.string().trim().min(1, "Required"),
  role: z.enum(ROLES),
  isActive: z.boolean(),
  password: z.string().min(8, "At least 8 characters").optional().or(z.literal("")),
});

function CreateUserForm({ onSubmit, onCancel, saving, serverError }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(createSchema), defaultValues: { role: "EDITOR" } });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4">
      <FormField label="Name *" error={errors.name}>
        <input {...register("name")} className="form-input" />
      </FormField>
      <FormField label="Email *" error={errors.email}>
        <input {...register("email")} type="email" className="form-input" />
      </FormField>
      <FormField label="Password *" error={errors.password} hint="At least 8 characters">
        <input {...register("password")} type="password" className="form-input" />
      </FormField>
      <FormField label="Role *" error={errors.role}>
        <select {...register("role")} className="form-input">
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </FormField>

      {serverError && <p className="text-sm text-red-600">{serverError}</p>}

      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
          Cancel
        </button>
        <button type="submit" disabled={saving} className="rounded-lg bg-gradient-to-r from-brand-600 to-brand-700 px-4 py-2 text-sm font-semibold text-white shadow-md hover:shadow-lg disabled:opacity-60">
          {saving ? "Creating..." : "Create Admin"}
        </button>
      </div>
    </form>
  );
}

function EditUserForm({ item, isSelf, onSubmit, onCancel, saving, serverError }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(editSchema),
    defaultValues: { name: item.name, role: item.role, isActive: item.isActive, password: "" },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4">
      <FormField label="Name *" error={errors.name}>
        <input {...register("name")} className="form-input" />
      </FormField>
      <p className="text-xs text-gray-400">Email: {item.email} (cannot be changed)</p>
      <FormField label="Role *" error={errors.role} hint={isSelf ? "You cannot change your own role." : undefined}>
        <select {...register("role")} disabled={isSelf} className="form-input disabled:bg-gray-50 disabled:text-gray-400">
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </FormField>
      <FormField>
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" {...register("isActive")} disabled={isSelf} className="h-4 w-4 rounded border-gray-300" />
          Active {isSelf && <span className="text-xs text-gray-400">(you cannot deactivate yourself)</span>}
        </label>
      </FormField>
      <FormField label="Reset Password" error={errors.password} hint="Leave blank to keep the current password">
        <input {...register("password")} type="password" className="form-input" placeholder="New password (optional)" />
      </FormField>

      {serverError && <p className="text-sm text-red-600">{serverError}</p>}

      <div className="flex justify-end gap-2">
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

export default function Users() {
  const queryClient = useQueryClient();
  const { admin } = useAuth();
  const { data, isLoading } = useQuery({ queryKey: ["admin", "users"], queryFn: usersApi.list });

  const [modalItem, setModalItem] = useState(undefined); // undefined=closed, null=create, object=edit
  const [serverError, setServerError] = useState("");

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["admin", "users"] });

  const createMutation = useMutation({
    mutationFn: usersApi.create,
    onSuccess: () => {
      invalidate();
      setModalItem(undefined);
    },
    onError: (err) => setServerError(err.response?.data?.error || "Failed to create admin"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => usersApi.update(id, data),
    onSuccess: () => {
      invalidate();
      setModalItem(undefined);
    },
    onError: (err) => setServerError(err.response?.data?.error || "Failed to update admin"),
  });

  const handleEditSubmit = (formData) => {
    setServerError("");
    const payload = { ...formData };
    if (!payload.password) delete payload.password;
    updateMutation.mutate({ id: modalItem.id, data: payload });
  };

  return (
    <div>
      <AdminPageHeader title="Admin Users" onAdd={() => setModalItem(null)} addLabel="Add Admin" />

      <DataTable
        isLoading={isLoading}
        rows={data}
        onEdit={(row) => {
          setServerError("");
          setModalItem(row);
        }}
        columns={[
          { key: "name", label: "Name" },
          { key: "email", label: "Email" },
          {
            key: "role",
            label: "Role",
            render: (r) => (
              <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700">{r.role}</span>
            ),
          },
          {
            key: "isActive",
            label: "Status",
            render: (row) => (
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${row.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                {row.isActive ? "Active" : "Disabled"}
              </span>
            ),
          },
          {
            key: "lastLoginAt",
            label: "Last Login",
            render: (r) => (r.lastLoginAt ? new Date(r.lastLoginAt).toLocaleString() : "Never"),
          },
        ]}
      />

      <Modal open={modalItem !== undefined} onClose={() => setModalItem(undefined)} title={modalItem ? "Edit Admin" : "Add Admin"}>
        {modalItem === null ? (
          <CreateUserForm
            onSubmit={(data) => {
              setServerError("");
              createMutation.mutate(data);
            }}
            onCancel={() => setModalItem(undefined)}
            saving={createMutation.isPending}
            serverError={serverError}
          />
        ) : (
          modalItem && (
            <EditUserForm
              item={modalItem}
              isSelf={modalItem.id === admin.id}
              onSubmit={handleEditSubmit}
              onCancel={() => setModalItem(undefined)}
              saving={updateMutation.isPending}
              serverError={serverError}
            />
          )
        )}
      </Modal>
    </div>
  );
}
