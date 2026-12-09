import { NavLink } from "react-router";
import { Film, Users, UserPlus, CalendarDays, ArrowUpRight, Pencil } from "lucide-react";

import Navbar from "../components/layout/Navbar";
import GenreChart from "../components/GenreChart";

function Summary({ total, title, subtitle, icon: Icon }) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/30 hover:from-white/[0.12]">
      {/* Glow dekoratif */}
      <div className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-white/5 blur-2xl transition duration-300 group-hover:bg-white/10" />

      <div className="flex items-start justify-between gap-1">
        <p className="text-xs font-medium uppercase tracking-widest text-white/50">
          {title}
        </p>
        <div className="rounded-lg border border-white/10 bg-white/5 p-2 text-white/70 transition group-hover:bg-white group-hover:text-black">
          <Icon size={16} />
        </div>
      </div>

      <h3 className="mt-6 text-4xl font-semibold tabular-nums tracking-tight text-white">
        {total}
      </h3>

      <div className="mt-4 border-t border-white/10 pt-3">
        <p className="text-sm text-white/50">{subtitle}</p>
      </div>
    </div>
  );
}

function Panel({ title, action, children }) {
  return (
    <section className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-6">
      {/* Glow dekoratif */}
      <div className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-white/5 blur-3xl" />

      <div className="relative mb-4 flex items-center justify-between">
        <h4 className="text-h4 text-white">{title}</h4>
        {action}
      </div>

      <div className="relative">{children}</div>
    </section>
  );
}

function NewestMovies({ index, title, genre, timeAdded }) {
  return (
    <div className="group -mx-3 flex items-center justify-between gap-3 rounded-lg border-b border-white/10 px-3 py-3 transition last:border-b-0 hover:bg-white/5">
      <div className="flex min-w-0 items-center gap-4">
        <span className="w-6 text-sm font-medium tabular-nums text-white/30 transition group-hover:text-white/70">
          {String(index).padStart(2, "0")}
        </span>

        <div className="flex min-w-0 flex-col gap-1.5">
          <h5 className="truncate text-h5 text-white">{title}</h5>
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/70">
              {genre}
            </span>
            <span className="text-xs text-white/40">{timeAdded}</span>
          </div>
        </div>
      </div>

      <button className="flex cursor-pointer items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 text-xs text-white/80 transition hover:border-white hover:bg-white hover:text-black">
        <Pencil size={12} />
        Edit
      </button>
    </div>
  );
}

function UserRow({ name, email, plan, joinedAt }) {
  return (
    <tr className="group border-b border-white/10 transition last:border-b-0 hover:bg-white/5">
      <td className="py-3 pr-4">
        <div className="flex items-center gap-3">
          <span className="grid size-8 shrink-0 place-items-center rounded-full border border-white/15 bg-white/10 text-xs font-semibold uppercase text-white/80 transition group-hover:bg-white group-hover:text-black">
            {name.charAt(0)}
          </span>
          <span className="text-sm font-medium text-white">{name}</span>
        </div>
      </td>
      <td className="py-3 pr-4 text-sm text-white/50">{email}</td>
      <td className="py-3 pr-4">
        <span
          className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
            planStyle[plan] ?? planStyle.Individual
          }`}
        >
          {plan}
        </span>
      </td>
      <td className="py-3 text-sm tabular-nums text-white/40">{joinedAt}</td>
    </tr>
  );
}

const planStyle = {
  Individual: "border-white/15 bg-transparent text-white/60",
  Berdua: "border-white/20 bg-white/10 text-white/80",
  Keluarga: "border-white bg-white text-black",
};

const genreData = [
  {genre: 'drama', count: 1 },
  {genre: 'aksi', count: 10},
  {genre: 'horor', count: 14},
  {genre: 'komedi', count: 2}
];

export default function AdminDashboardPage() {
  return (
    <>
      <Navbar />
      <div className="py-10 px-50 max-sm:p-5 max-sm:pr-0 flex flex-col gap-8 bg-page-header-background">
        <h3 className="text-h3 text-white">Dashboard</h3>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Summary icon={Film} total={13} title="Total Film" subtitle="Semua film di katalog" />
          <Summary icon={Users} total={10} title="Total Pengguna" subtitle="Akun terdaftar" />
          <Summary icon={UserPlus} total={13} title="Pengguna Baru" subtitle="7 hari terakhir" />
          <Summary icon={CalendarDays} total={13} title="Film Bulan Ini" subtitle="Desember 2026" />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Panel
              title="Film Terbaru"
              action={
                <NavLink
                  to="/admin-film"
                  end
                  className="group flex items-center gap-1 text-sm text-white/60 transition hover:text-white"
                >
                  Lihat semua film
                  <ArrowUpRight
                    size={14}
                    className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </NavLink>
              }
            >
              <NewestMovies index={1} title="Title 1" genre="Genre 1" timeAdded="1 Des 2026" />
              <NewestMovies index={2} title="Title 2" genre="Genre 1" timeAdded="1 Des 2026" />
              <NewestMovies index={3} title="Title 3" genre="Genre 1" timeAdded="1 Des 2026" />
              <NewestMovies index={4} title="Title 4" genre="Genre 1" timeAdded="1 Des 2026" />
              <NewestMovies index={5} title="Title 5" genre="Genre 1" timeAdded="1 Des 2026" />
            </Panel>
          </div>

          <div className="lg:col-span-2">
            <Panel title="Film per Genre">
              <GenreChart data={genreData} />
            </Panel>
          </div>
        </div>

        <section className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-6">
          {/* Glow dekoratif */}
          <div className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-white/5 blur-3xl" />

          <div className="relative mb-4 flex items-center justify-between">
            <h4 className="text-h4 text-white">Pengguna Terbaru</h4>
            <NavLink
              to="/admin-users"
              end
              className="group flex items-center gap-1 text-sm text-white/60 transition hover:text-white"
            >
              Lihat semua pengguna
              <ArrowUpRight
                size={14}
                className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </NavLink>
          </div>

          <div className="relative overflow-x-auto">
            <table className="w-full min-w-[520px] text-left">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="pb-3 pr-4 text-xs font-medium uppercase tracking-widest text-white/40">Nama</th>
                  <th className="pb-3 pr-4 text-xs font-medium uppercase tracking-widest text-white/40">Email</th>
                  <th className="pb-3 pr-4 text-xs font-medium uppercase tracking-widest text-white/40">Paket</th>
                  <th className="pb-3 text-xs font-medium uppercase tracking-widest text-white/40">Tanggal Daftar</th>
                </tr>
              </thead>
              <tbody>
                <UserRow name="Jek" email="jek@example.com" plan="Berdua" joinedAt="1 Des 2026" />
                <UserRow name="Swan" email="swan@example.com" plan="Keluarga" joinedAt="1 Des 2026" />
                <UserRow name="Kyle" email="kyle@example.com" plan="Individual" joinedAt="1 Des 2026" />
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}