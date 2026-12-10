import Navbar from "../components/layout/Navbar";

import { useState } from "react";
import {
  Plus,
  Search,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import { NavLink } from "react-router";

const genres = [
  "Semua",
  "Drama",
  "Aksi",
  "Komedi",
  "Romantis",
  "Dokumenter",
  "Fiksi Ilmiah",
];

function Badge({ children, solid = false }) {
  return (
    <span
      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
        solid
          ? "border-white/20 bg-white/10 text-white/80"
          : "border-white/15 bg-transparent text-white/60"
      }`}
    >
      {children}
    </span>
  );
}

function IconButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="grid size-8 cursor-pointer place-items-center rounded-md border border-white/15 text-white/70 transition hover:border-white hover:bg-white hover:text-black"
    >
      {children}
    </button>
  );
}


function MovieRow({ title, type, genre, releaseYear, addedAt }) {
  return (
    <tr className="group border-b border-white/10 transition last:border-b-0 hover:bg-white/5">
      <td className="py-3 pr-4">
        <div className="text-sm font-medium text-white">{title}</div>
      </td>
      <td className="py-3 pr-4"><Badge solid>{type}</Badge></td>
      <td className="py-3 pr-4"><Badge>{genre}</Badge></td>
      <td className="py-3 pr-4 text-sm tabular-nums text-white/50">{releaseYear}</td>
      <td className="py-3 pr-4 text-sm tabular-nums text-white/40">{addedAt}</td>
      <td className="py-3">
        <div className="flex justify-end gap-2">
          <IconButton label={`Edit ${title}`}>
            <Pencil size={14} />
          </IconButton>
          <IconButton label={`Hapus ${title}`}>
            <Trash2 size={14} />
          </IconButton>
        </div>
      </td>
    </tr>
  );
}

function Pagination() {
  const pageBtn =
    "grid h-8 min-w-8 cursor-pointer place-items-center rounded-md border px-2 text-xs font-medium tabular-nums transition";

  return (
    <div className="relative mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
      <p className="text-xs text-white/40">
        Menampilkan <span className="text-white/80">1-5</span> dari{" "}
        <span className="text-white/80">13</span> film
      </p>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled
          aria-label="Halaman sebelumnya"
          className={`${pageBtn} border-white/15 text-white/70 disabled:pointer-events-none disabled:opacity-30`}
        >
          <ChevronLeft size={14} />
        </button>

        <button
          type="button"
          aria-current="page"
          className={`${pageBtn} border-white bg-white text-black`}
        >
          1
        </button>
        {[2, 3].map((p) => (
          <button
            key={p}
            type="button"
            className={`${pageBtn} border-white/15 text-white/60 hover:border-white/40 hover:text-white`}
          >
            {p}
          </button>
        ))}

        <button
          type="button"
          aria-label="Halaman berikutnya"
          className={`${pageBtn} border-white/15 text-white/70 hover:border-white hover:bg-white hover:text-black`}
        >
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}

export default function AdminMoviesPage() {
  const [genre, setGenre] = useState("Semua");
  const [query, setQuery] = useState("");

  return (
    <>
      <Navbar />
      <div className="py-10 px-50 max-sm:p-5 max-sm:pr-0 flex flex-col gap-8 bg-page-header-background">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <h4 className="text-h4 text-white">Film</h4>
              <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/60">
                13 film
              </span>
            </div>
            <p className="text-sm text-white/50">
              Kelola katalog film: tambah, ubah, dan cari judul.
            </p>
          </div>

          <NavLink to='/admin-content-form' end>
            <button className="flex cursor-pointer items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-white/80 active:scale-95">
              <Plus size={16} />
              Tambah Film
            </button>
          </NavLink>
        </div>

        {/* Filter bar */}
        <section className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-4">
          <div className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-white/5 blur-3xl" />

          <div className="relative flex flex-col gap-4">
            {/* Search */}
            <div className="group relative">
              <Search
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 transition group-focus-within:text-white"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari judul film"
                className="w-full rounded-lg border border-white/10 bg-white/5 py-2.5 pl-10 pr-10 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-white/40 focus:bg-white/10"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Hapus pencarian"
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-white/40 transition hover:text-white"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Genre chips */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {genres.map((g) => {
                const active = g === genre;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGenre(g)}
                    className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                      active
                        ? "border-white bg-white text-black"
                        : "border-white/15 text-white/60 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {g}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-6">
          <div className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-white/5 blur-3xl" />

          <div className="relative overflow-x-auto">
            <table className="w-full min-w-[720px] text-left">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="pb-3 pr-4 text-xs font-medium uppercase tracking-widest text-white/40">Judul</th>
                  <th className="pb-3 pr-4 text-xs font-medium uppercase tracking-widest text-white/40">Tipe</th>
                  <th className="pb-3 pr-4 text-xs font-medium uppercase tracking-widest text-white/40">Genre</th>
                  <th className="pb-3 pr-4 text-xs font-medium uppercase tracking-widest text-white/40">Tahun</th>
                  <th className="pb-3 pr-4 text-xs font-medium uppercase tracking-widest text-white/40">Ditambahkan</th>
                  <th className="pb-3 text-right text-xs font-medium uppercase tracking-widest text-white/40">Aksi</th>
                </tr>
              </thead>
              <tbody>
                <MovieRow title="Senja di Kota Tua" type="Film" genre="Drama" releaseYear="2025" addedAt="1 Des 2026" />
                <MovieRow title="Senja di Kota Tua" type="series" genre="Drama" releaseYear="2025" addedAt="1 Des 2026" />
                <MovieRow title="Senja di Kota Tua" type="Film" genre="Drama" releaseYear="2025" addedAt="1 Des 2026" />
                <MovieRow title="Senja di Kota Tua" type="Series" genre="Drama" releaseYear="2025" addedAt="1 Des 2026" />
              </tbody>
            </table>
            <Pagination />
          </div>
        </section>
      </div>
    </>
  );
}