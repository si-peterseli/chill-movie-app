import { useState } from "react";
import { NavLink, useParams } from "react-router";
import { ArrowLeft, Clapperboard, Film, Image, Plus, Trash2, Tv } from "lucide-react";

import Navbar from "../components/layout/Navbar";

const inputCls =
  "w-full rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-white/40 focus:bg-white/10";

/* Components */

function Panel({ title, description, action, children }) {
  return (
    <section className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-6">
      <div className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-white/5 blur-3xl" />
      <div className="relative mb-5 flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h5 className="text-h5 text-white">{title}</h5>
          {description && <p className="text-xs text-white/40">{description}</p>}
        </div>
        {action}
      </div>
      <div className="relative flex flex-col gap-4">{children}</div>
    </section>
  );
}

function Field({ label, hint, className = "", children }) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      <span className="text-xs font-medium uppercase tracking-widest text-white/40">
        {label}
      </span>
      {children}
      {hint && <span className="text-xs text-white/30">{hint}</span>}
    </label>
  );
}

function Switch({ label, description }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4">
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-medium text-white">{label}</span>
        <span className="text-xs text-white/40">{description}</span>
      </div>
      <span className="relative inline-flex shrink-0">
        <input type="checkbox" className="peer sr-only" />
        <span className="h-6 w-11 rounded-full border border-white/15 bg-white/10 transition peer-checked:bg-white peer-focus-visible:ring-2 peer-focus-visible:ring-white/40" />
        <span className="absolute left-0.5 top-0.5 size-5 rounded-full bg-white transition peer-checked:translate-x-5 peer-checked:bg-black" />
      </span>
    </label>
  );
}

function TypeOption({ active, icon: Icon, title, subtitle, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex cursor-pointer flex-col items-start gap-3 rounded-lg border p-4 text-left transition ${
        active
          ? "border-white bg-white text-black"
          : "border-white/15 text-white/70 hover:border-white/40 hover:text-white"
      }`}
    >
      <Icon size={18} />
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className={`text-xs ${active ? "text-black/60" : "text-white/40"}`}>{subtitle}</p>
      </div>
    </button>
  );
}

const createEpisode = (number) => ({
  uid: crypto.randomUUID(), // key sementara; di mode edit pakai id dari database
  episode_number: number,
  title: "",
  description: "",
  thumbnail_url: "",
  video_url: "",
  duration_seconds: "",
});

function EpisodeCard({ episode, onChange, onRemove }) {
  const bind = (field) => ({
    value: episode[field],
    onChange: (e) => onChange(episode.uid, field, e.target.value),
  });

  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="grid size-8 place-items-center rounded-full border border-white/15 bg-white/10 text-xs font-semibold tabular-nums text-white/80">
            {episode.episode_number || "?"}
          </span>
          <span className="text-sm font-medium text-white">
            {episode.title || `Episode ${episode.episode_number || ""}`}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onRemove(episode.uid)}
          aria-label={`Hapus episode ${episode.episode_number}`}
          className="grid size-8 cursor-pointer place-items-center rounded-md border border-white/15 text-white/60 transition hover:border-white hover:bg-white hover:text-black"
        >
          <Trash2 size={14} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
        <Field label="No. Episode" className="sm:col-span-2">
          <input type="number" min="1" className={inputCls} {...bind("episode_number")} />
        </Field>
        <Field label="Judul Episode" className="sm:col-span-4">
          <input type="text" maxLength={255} placeholder="Judul episode" className={inputCls} {...bind("title")} />
        </Field>
        <Field label="Deskripsi" className="sm:col-span-6">
          <textarea rows={2} placeholder="Ringkasan episode" className={`${inputCls} resize-none`} {...bind("description")} />
        </Field>
        <Field label="Thumbnail URL" className="sm:col-span-3">
          <input type="text" placeholder="https://..." className={inputCls} {...bind("thumbnail_url")} />
        </Field>
        <Field label="Video URL" className="sm:col-span-3">
          <input type="text" placeholder="https://..." className={inputCls} {...bind("video_url")} />
        </Field>
        <Field label="Durasi (detik)" className="sm:col-span-2">
          <input type="number" min="0" placeholder="2700" className={inputCls} {...bind("duration_seconds")} />
        </Field>
      </div>
    </div>
  );
}

/* ---------- Page ---------- */

export default function AdminContentFormPage() {
  const { id } = useParams(); // ada id = mode edit
  const isEdit = Boolean(id);
  const [type, setType] = useState("film");
  const [episodes, setEpisodes] = useState(() => [createEpisode(1)]);

  const addEpisode = () =>
    setEpisodes((prev) => {
      const last = Math.max(0, ...prev.map((e) => Number(e.episode_number) || 0));
      return [...prev, createEpisode(last + 1)];
    });

  const updateEpisode = (uid, field, value) =>
    setEpisodes((prev) =>
      prev.map((e) => (e.uid === uid ? { ...e, [field]: value } : e))
    );

  const removeEpisode = (uid) =>
    setEpisodes((prev) => prev.filter((e) => e.uid !== uid));

  return (
    <>
      <Navbar />
      {/* <div className="py-10 px-50 max-sm:p-5 max-sm:pr-0 flex flex-col gap-8 bg-page-header-background"> */}
      <div className="flex flex-col gap-8 bg-page-header-background px-5 py-10 pb-28 sm:px-10 lg:px-50">
        {/* Header */}
        <div className="flex flex-col gap-4">
          <NavLink
            to="/admin-film"
            end
            className="group flex w-fit items-center gap-1.5 text-sm text-white/50 transition hover:text-white"
          >
            <ArrowLeft size={14} className="transition group-hover:-translate-x-0.5" />
            Kembali ke daftar film
          </NavLink>
          <div className="flex flex-col gap-2">
            <h4 className="text-h4 text-white">
              {isEdit ? "Edit Konten" : "Tambah Konten"}
            </h4>
            <p className="text-sm text-white/50">
              {isEdit
                ? "Perbarui informasi film atau series di katalog."
                : "Isi detail film atau series yang akan ditambahkan ke katalog."}
            </p>
          </div>
        </div>

        <form className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Kolom kiri */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            <Panel title="Informasi Utama" description="Data yang tampil di halaman detail.">
              <Field label="Judul">
                <input type="text" maxLength={255} placeholder="Contoh: Senja di Kota Tua" className={inputCls} />
              </Field>

              <Field label="Deskripsi" hint="Sinopsis singkat konten.">
                <textarea rows={5} placeholder="Tulis sinopsis..." className={`${inputCls} resize-none`} />
              </Field>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Field label="Tahun Rilis">
                  <input type="number" min="1900" max="2100" placeholder="2026" className={inputCls} />
                </Field>
                <Field label="Rating Usia">
                  <input type="text" maxLength={5} placeholder="13+" className={inputCls} />
                </Field>
                <Field label="Rating">
                  <input type="number" min="1" max="5" step="0.1" placeholder="4.5" className={inputCls} />
                </Field>
              </div>
            </Panel>

            <Panel title="Pemeran & Kru" description="Pisahkan nama dengan koma.">
              <Field label="Pemeran">
                <textarea rows={3} placeholder="Nama A, Nama B, Nama C" className={`${inputCls} resize-none`} />
              </Field>
              <Field label="Pembuat Film">
                <textarea rows={3} placeholder="Sutradara, penulis, produser" className={`${inputCls} resize-none`} />
              </Field>
            </Panel>

            {type === "film" ? (
              <Panel title="Video" description="File video utama untuk film.">
                <Field label="Video URL">
                  <input type="text" placeholder="https://..." className={inputCls} />
                </Field>
                <Field label="Durasi (detik)" hint="Contoh: 7200 untuk 2 jam.">
                  <input type="number" min="0" placeholder="7200" className={inputCls} />
                </Field>
              </Panel>
            ) : (
              <Panel
                title="Episode"
                description={`${episodes.length} episode dalam series ini.`}
                action={
                  <button
                    type="button"
                    onClick={addEpisode}
                    className="flex cursor-pointer items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 text-xs text-white/80 transition hover:border-white hover:bg-white hover:text-black"
                  >
                    <Plus size={14} />
                    Tambah Episode
                  </button>
                }
              >
                {episodes.length === 0 ? (
                  <div className="grid place-items-center gap-2 rounded-lg border border-dashed border-white/15 py-10 text-center">
                    <Tv size={24} className="text-white/20" />
                    <p className="text-sm text-white/60">Belum ada episode</p>
                    <p className="text-xs text-white/30">Klik "Tambah Episode" untuk memulai.</p>
                  </div>
                ) : (
                  episodes.map((ep) => (
                    <EpisodeCard
                      key={ep.uid}
                      episode={ep}
                      onChange={updateEpisode}
                      onRemove={removeEpisode}
                    />
                  ))
                )}
              </Panel>
            )}
          </div>

          {/* Kolom kanan */}
          <div className="flex flex-col gap-4">
            <Panel title="Tipe Konten">
              <div className="grid grid-cols-2 gap-3">
                <TypeOption
                  active={type === "film"}
                  icon={Clapperboard}
                  title="Film"
                  subtitle="Satu video"
                  onClick={() => setType("film")}
                />
                <TypeOption
                  active={type === "series"}
                  icon={Tv}
                  title="Series"
                  subtitle="Banyak episode"
                  onClick={() => setType("series")}
                />
              </div>
            </Panel>

            <Panel title="Media" description="Gambar dan trailer konten.">
              <Field label="Poster URL">
                <input type="text" placeholder="https://..." className={inputCls} />
              </Field>

              <Field label="Backdrop URL">
                <input type="text" placeholder="https://..." className={inputCls} />
              </Field>

              <Field label="Trailer URL" hint="Opsional. URL atau ID YouTube.">
                <input type="text" placeholder="https://youtube.com/..." className={inputCls} />
              </Field>
            </Panel>

            <Panel title="Akses">
              <Switch label="Konten Premium" description="Hanya bisa ditonton pelanggan berbayar." />
            </Panel>
          </div>
        </form>
      </div>

      {/* Action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/80 px-5 py-4 backdrop-blur sm:px-10 lg:px-24">
        <div className="flex items-center justify-between gap-3">
          <p className="hidden items-center gap-2 text-xs text-white/40 sm:flex">
            <Film size={14} />
            {type === "film" ? "Film" : "Series"} · {isEdit ? "Mode edit" : "Konten baru"}
          </p>
          <div className="ml-auto flex gap-2">
            <NavLink
              to="/admin-film"
              end
              className="rounded-md border border-white/15 px-4 py-2 text-xs text-white/70 transition hover:border-white/40 hover:text-white"
            >
              Batal
            </NavLink>
            <button
              type="submit"
              className="cursor-pointer rounded-md bg-white px-5 py-2 text-xs font-medium text-black transition hover:bg-white/80 active:scale-95"
            >
              {isEdit ? "Simpan Perubahan" : "Simpan Konten"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}