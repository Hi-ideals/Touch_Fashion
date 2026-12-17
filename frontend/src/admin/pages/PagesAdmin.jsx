import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2 } from "lucide-react";
import AdminPageHeader from "../components/AdminPageHeader";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import FormField from "../components/FormField";
import { pagesApi } from "../../api/admin";
import { CONTENT_ICONS } from "../../lib/contentIcons";
import { ABOUT_DEFAULTS } from "../../lib/aboutDefaults";
import { youtubeId } from "../../lib/youtube";

// The content blocks the website actually displays.
const BLOCKS = [
  { key: "about", name: "About Us page", defaultTitle: "About Touch Fashion" },
  { key: "videos", name: "Our Videos (About page)", defaultTitle: "Our Videos", defaultContent: { items: [] } },
  { key: "whyChooseUs", name: "Why Choose Us (Home and About)", defaultTitle: "Why Choose Touch Fashion" },
  {
    key: "visionMission",
    name: "Vision & Mission (About page)",
    defaultTitle: ABOUT_DEFAULTS.visionMission.title,
    defaultContent: ABOUT_DEFAULTS.visionMission.content,
  },
  {
    key: "values",
    name: "Our Values (About page)",
    defaultTitle: ABOUT_DEFAULTS.values.title,
    defaultContent: ABOUT_DEFAULTS.values.content,
  },
];

/** A list of repeating entries (numbers, cards) with add and remove buttons. */
function Repeater({ label, hint, itemName, items, onChange, blank, children }) {
  const update = (index, field, value) =>
    onChange(items.map((item, i) => (i === index ? { ...item, [field]: value } : item)));

  return (
    <div>
      <p className="text-sm font-medium text-gray-700">{label}</p>
      {hint && <p className="text-xs text-gray-400">{hint}</p>}

      <div className="mt-2 space-y-3">
        {items.map((item, index) => (
          <div key={index} className="rounded-xl border border-gray-200 bg-gray-50/60 p-3">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wide text-brand-700">
                {itemName} {index + 1}
              </p>
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== index))}
                className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-600"
              >
                <Trash2 size={13} /> Remove
              </button>
            </div>
            {children(item, (field, value) => update(index, field, value))}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => onChange([...items, { ...blank }])}
        className="mt-3 flex items-center gap-1.5 rounded-lg border border-dashed border-gray-300 px-3 py-2 text-sm font-medium text-gray-600 hover:border-brand-400 hover:text-brand-700"
      >
        <Plus size={15} /> Add {itemName.toLowerCase()}
      </button>
    </div>
  );
}

function AboutFields({ content, setContent }) {
  return (
    <>
      <FormField label="Heading">
        <input
          value={content.heading}
          onChange={(e) => setContent({ ...content, heading: e.target.value })}
          className="form-input"
        />
      </FormField>
      <FormField label="Description" hint="Leave an empty line to start a new paragraph.">
        <textarea
          value={content.text}
          onChange={(e) => setContent({ ...content, text: e.target.value })}
          rows={9}
          className="form-input"
        />
      </FormField>
      <Repeater
        label="Highlight numbers"
        hint='Shown under the description, e.g. "200+" and "Products Catalogued". Three fit best.'
        itemName="Number"
        items={content.stats}
        onChange={(stats) => setContent({ ...content, stats })}
        blank={{ value: "", label: "" }}
      >
        {(stat, set) => (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_2fr]">
            <FormField label="Number">
              <input value={stat.value} onChange={(e) => set("value", e.target.value)} className="form-input" />
            </FormField>
            <FormField label="Caption">
              <input value={stat.label} onChange={(e) => set("label", e.target.value)} className="form-input" />
            </FormField>
          </div>
        )}
      </Repeater>
    </>
  );
}

/** Cards with an icon, a heading and a description. */
function IconCards({ hint, items, onChange }) {
  return (
    <Repeater
      label="Cards"
      hint={hint}
      itemName="Card"
      items={items}
      onChange={onChange}
      blank={{ icon: "Star", title: "", description: "" }}
    >
      {(card, set) => {
        const { Icon } = CONTENT_ICONS[card.icon] || CONTENT_ICONS.Star;
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FormField label="Heading">
                <input value={card.title} onChange={(e) => set("title", e.target.value)} className="form-input" />
              </FormField>
              <FormField label="Icon">
                <div className="flex items-center gap-2">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                    <Icon size={18} />
                  </span>
                  <select value={card.icon} onChange={(e) => set("icon", e.target.value)} className="form-input">
                    {Object.entries(CONTENT_ICONS).map(([value, option]) => (
                      <option key={value} value={value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </FormField>
            </div>
            <FormField label="Description">
              <textarea
                value={card.description}
                onChange={(e) => set("description", e.target.value)}
                rows={2}
                className="form-input"
              />
            </FormField>
          </div>
        );
      }}
    </Repeater>
  );
}

function WhyChooseUsFields({ content, setContent }) {
  return (
    <>
      <FormField label="Small heading" hint="The short line shown above the title.">
        <input
          value={content.subtitle}
          onChange={(e) => setContent({ ...content, subtitle: e.target.value })}
          className="form-input"
        />
      </FormField>
      <IconCards
        hint="Four fit best in one row."
        items={content.items}
        onChange={(items) => setContent({ ...content, items })}
      />
    </>
  );
}

function ValuesFields({ content, setContent }) {
  return (
    <IconCards
      hint="Three or six fit best."
      items={content.items}
      onChange={(items) => setContent({ ...content, items })}
    />
  );
}

function VisionMissionFields({ content, setContent }) {
  return ["vision", "mission"].map((name) => {
    const card = content[name];
    const set = (field, value) => setContent({ ...content, [name]: { ...card, [field]: value } });
    return (
      <div key={name} className="space-y-3 rounded-xl border border-gray-200 bg-gray-50/60 p-3">
        <p className="text-xs font-bold uppercase tracking-wide text-brand-700">{name}</p>
        <FormField label="Heading">
          <input value={card.title} onChange={(e) => set("title", e.target.value)} className="form-input" />
        </FormField>
        <FormField label="Description">
          <textarea value={card.text} onChange={(e) => set("text", e.target.value)} rows={4} className="form-input" />
        </FormField>
      </div>
    );
  });
}

function VideosFields({ content, setContent }) {
  return (
    <Repeater
      label="YouTube videos"
      hint="Paste the link from YouTube. The section stays hidden until you add one."
      itemName="Video"
      items={content.items}
      onChange={(items) => setContent({ ...content, items })}
      blank={{ url: "", title: "" }}
    >
      {(video, set) => {
        const id = youtubeId(video.url);
        const invalid = video.url.trim() && !id;
        return (
          <div className="space-y-3">
            <FormField
              label="YouTube link"
              error={invalid ? { message: "This is not a YouTube video link." } : null}
            >
              <input
                value={video.url}
                onChange={(e) => set("url", e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="form-input"
              />
            </FormField>
            <FormField label="Caption (optional)">
              <input value={video.title} onChange={(e) => set("title", e.target.value)} className="form-input" />
            </FormField>
            {id && (
              <img src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`} alt="Video preview" className="w-48 rounded-lg" />
            )}
          </div>
        );
      }}
    </Repeater>
  );
}

const FIELDS = {
  videos: VideosFields,
  about: AboutFields,
  whyChooseUs: WhyChooseUsFields,
  visionMission: VisionMissionFields,
  values: ValuesFields,
};

// Stored content -> what the form edits.
function toForm(key, content = {}) {
  if (key === "about") {
    return {
      heading: content.heading || "",
      text: (content.paragraphs || []).join("\n\n"),
      stats: content.stats || [],
    };
  }
  if (key === "visionMission") {
    const card = (c) => ({ title: c?.title || "", text: c?.text || "" });
    return { vision: card(content.vision), mission: card(content.mission) };
  }
  if (key === "values") return { items: content.items || [] };
  if (key === "videos") {
    return { items: (content.items || []).map((v) => ({ url: v.url || "", title: v.title || "" })) };
  }
  return { subtitle: content.subtitle || "", items: content.items || [] };
}

// Form values -> what gets stored. Fields the form does not show are kept.
function toContent(key, form, original = {}) {
  const filledCards = () => form.items.filter((c) => c.title?.trim() || c.description?.trim());

  if (key === "about") {
    return {
      ...original,
      heading: form.heading.trim(),
      paragraphs: form.text
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
      stats: form.stats.filter((s) => s.value?.trim() || s.label?.trim()),
    };
  }
  if (key === "visionMission") return { ...original, ...form };
  if (key === "values") return { ...original, items: filledCards() };
  if (key === "videos") {
    const items = form.items.map((v) => ({ url: v.url.trim(), title: v.title.trim() })).filter((v) => v.url);
    return { ...original, items };
  }
  return { ...original, subtitle: form.subtitle.trim(), items: filledCards() };
}

function PageForm({ block, onSubmit, onCancel, saving, serverError }) {
  const [title, setTitle] = useState(block.title);
  const [content, setContent] = useState(() => toForm(block.key, block.content));
  const [formError, setFormError] = useState("");
  const Fields = FIELDS[block.key];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (block.key === "videos" && content.items.some((v) => v.url.trim() && !youtubeId(v.url))) {
      setFormError("Fix or remove the links that are not YouTube videos.");
      return;
    }
    setFormError("");
    onSubmit(block.key, { title: title.trim(), content: toContent(block.key, content, block.content) });
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
      <FormField label="Title">
        <input value={title} onChange={(e) => setTitle(e.target.value)} className="form-input" />
      </FormField>

      <Fields content={content} setContent={setContent} />

      {(formError || serverError) && <p className="text-sm text-red-600">{formError || serverError}</p>}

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

export default function PagesAdmin() {
  const queryClient = useQueryClient();
  const { data, isLoading, isError } = useQuery({ queryKey: ["admin", "pages"], queryFn: pagesApi.list });

  const [editing, setEditing] = useState(null);
  const [serverError, setServerError] = useState("");

  const saveMutation = useMutation({
    mutationFn: ({ key, data }) => pagesApi.upsert(key, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "pages"] });
      queryClient.invalidateQueries({ queryKey: ["pages"] });
      setEditing(null);
    },
    onError: (err) => setServerError(err.response?.data?.error || "Failed to save content"),
  });

  // Always list every block, so one that is missing from the database can still be filled in.
  // Nothing is listed if loading failed: saving a blank form would overwrite the stored content.
  const rows =
    !isError && data
      ? BLOCKS.map((block) => {
          const saved = data.find((page) => page.key === block.key);
          return {
            ...block,
            ...saved,
            title: saved?.title ?? block.defaultTitle,
            content: saved?.content ?? block.defaultContent,
          };
        })
      : [];

  return (
    <div>
      <AdminPageHeader title="Page Content" />
      <p className="mb-4 -mt-3 text-sm text-gray-500">
        Click the pencil to change the text shown on the website.
      </p>

      <DataTable
        isLoading={isLoading}
        rows={rows}
        rowKey="key"
        emptyMessage="Could not load the page content. Please refresh."
        onEdit={(row) => {
          setServerError("");
          setEditing(row);
        }}
        columns={[
          { key: "name", label: "Section" },
          { key: "title", label: "Title" },
          {
            key: "updatedAt",
            label: "Updated",
            render: (r) => (r.updatedAt ? new Date(r.updatedAt).toLocaleString() : "-"),
          },
        ]}
      />

      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing ? `Edit ${editing.name}` : ""} wide>
        {editing && (
          <PageForm
            block={editing}
            onSubmit={(key, data) => {
              setServerError("");
              saveMutation.mutate({ key, data });
            }}
            onCancel={() => setEditing(null)}
            saving={saveMutation.isPending}
            serverError={serverError}
          />
        )}
      </Modal>
    </div>
  );
}
