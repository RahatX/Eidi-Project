"use client";
import React, { useState, useEffect } from "react";
import {
  Users,
  Calendar,
  LogOut,
  Search,
  UserPlus,
  Trash2,
  RefreshCcw,
} from "lucide-react";
import { useRouter } from "next/navigation";
import NextImage from "next/image";
import gsap from "gsap";
import { useCallback } from "react";

interface UserEntry {
  _id: string;
  name: string;
  enteredAt: string;
  eidiStatus?: string;
  proof?: string;
}

const AdminDashboard = () => {
  const [users, setUsers] = useState<UserEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProof, setSelectedProof] = useState<string | null>(null);
  const router = useRouter();

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/user");
      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await response.json();
      if (response.ok) {
        // Sort by most recent first
        const sortedUsers = data.users.sort(
          (a: UserEntry, b: UserEntry) =>
            new Date(b.enteredAt).getTime() - new Date(a.enteredAt).getTime(),
        );
        setUsers(sortedUsers);
      }
    } catch (err) {
      console.error("Failed to fetch users", err);
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchUsers();

    // Entrance animation
    gsap.from(".dash-header", {
      y: -20,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    });
    gsap.from(".stats-card", {
      scale: 0.9,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "back.out(1.4)",
      delay: 0.2,
    });
    gsap.from(".table-container", {
      y: 20,
      opacity: 0,
      duration: 1,
      delay: 0.5,
      ease: "power2.out",
    });
  }, [fetchUsers]);

  const sentCount = users.filter((u) => u.eidiStatus === "sent").length;
  const pendingCount = users.length - sentCount;

  const handleLogout = () => {
    gsap.to(".dashboard-root", {
      opacity: 0,
      duration: 0.5,
      onComplete: () => router.push("/admin/login"),
    });
  };

  const deleteUser = async (id: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      const response = await fetch(`/api/user?id=${id}`, { method: "DELETE" });
      if (response.ok) {
        setUsers(users.filter((u) => u._id !== id));
      }
    } catch (err) {
      console.error("Failed to delete user", err);
    }
  };

  const updateStatus = async (id: string, currentStatus?: string) => {
    const newStatus = currentStatus === "sent" ? "pending" : "sent";
    try {
      const response = await fetch("/api/user/eidi", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: id, eidiStatus: newStatus }),
      });
      if (response.ok) {
        setUsers(
          users.map((u) =>
            u._id === id ? { ...u, eidiStatus: newStatus } : u,
          ),
        );
      }
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="dashboard-root min-h-screen bg-zinc-950 text-white selection:bg-purple-500/30">
      {/* Sidebar / Top Nav */}
      <header className="dash-header sticky top-0 z-50 bg-zinc-900/50 backdrop-blur-xl border-b border-white/5 px-6 md:px-10 py-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-600/10 border border-purple-500/20 rounded-2xl flex items-center justify-center text-purple-400">
              <Users size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                User Dashboard
              </h1>
              <p className="text-zinc-500 text-sm">
                Managing Eid Festival entries
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 px-6 py-2.5 rounded-full text-zinc-400 hover:text-white transition-all text-sm font-semibold"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 md:p-10">
        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="stats-card bg-zinc-900/40 border border-white/5 p-8 rounded-[32px] relative overflow-hidden group hover:border-purple-500/30 transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 blur-2xl rounded-full group-hover:bg-purple-500/10 transition-all" />
            <h3 className="text-zinc-500 text-sm font-semibold uppercase tracking-wider mb-2">
              Total Entries
            </h3>
            <div className="text-5xl font-bold">{users.length}</div>
            <p className="text-emerald-400 text-sm mt-4 flex items-center gap-1">
              <UserPlus size={14} /> Live database stats
            </p>
          </div>

          <div className="stats-card bg-zinc-900/40 border border-white/5 p-8 rounded-[32px] relative overflow-hidden group hover:border-emerald-500/30 transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-2xl rounded-full group-hover:bg-emerald-500/10 transition-all" />
            <h3 className="text-zinc-500 text-sm font-semibold uppercase tracking-wider mb-2">
              Eidi Sent
            </h3>
            <div className="text-5xl font-bold">{sentCount}</div>
            <p className="text-emerald-400 text-sm mt-4 flex items-center gap-1">
              <Calendar size={14} /> Celebration success
            </p>
          </div>

          <div className="stats-card bg-zinc-900/40 border border-white/5 p-8 rounded-[32px] relative overflow-hidden group hover:border-blue-500/30 transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-2xl rounded-full group-hover:bg-blue-500/10 transition-all" />
            <h3 className="text-zinc-500 text-sm font-semibold uppercase tracking-wider mb-2">
              Pending Eidi
            </h3>
            <div className="text-5xl font-bold">{pendingCount}</div>
            <p className="text-blue-400 text-sm mt-4 flex items-center gap-1">
              <RefreshCcw size={14} /> Follow-up suggested
            </p>
          </div>
        </div>

        {/* User Table Section */}
        <div className="table-container bg-zinc-900/30 border border-white/5 rounded-[40px] p-2 md:p-4 overflow-hidden shadow-2xl backdrop-blur-sm">
          <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-bold">Recent Signups</h2>
              <button
                onClick={fetchUsers}
                disabled={loading}
                className="p-2 bg-white/5 border border-white/10 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-all disabled:opacity-50"
                title="Refresh Data"
              >
                <RefreshCcw
                  size={16}
                  className={
                    loading
                      ? "animate-spin"
                      : "hover:rotate-180 transition-transform duration-500"
                  }
                />
              </button>
            </div>
            <div className="relative group">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-purple-400 transition-colors"
                size={18}
              />
              <input
                type="text"
                placeholder="Search by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-black/50 border border-white/5 rounded-full pl-12 pr-6 py-3 w-full md:w-80 focus:outline-none focus:border-purple-500/50 transition-all text-sm"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="px-8 py-4 text-zinc-500 text-xs font-bold uppercase tracking-widest">
                    User ID
                  </th>
                  <th className="px-8 py-4 text-zinc-500 text-xs font-bold uppercase tracking-widest">
                    Name
                  </th>
                  <th className="px-8 py-4 text-zinc-500 text-xs font-bold uppercase tracking-widest">
                    Entered At
                  </th>
                  <th className="px-8 py-4 text-zinc-500 text-xs font-bold uppercase tracking-widest">
                    Eidi Status
                  </th>
                  <th className="px-8 py-4 text-zinc-500 text-xs font-bold uppercase tracking-widest text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/3">
                {loading ? (
                  Array(5)
                    .fill(0)
                    .map((_, i) => (
                      <tr key={i} className="animate-pulse">
                        <td colSpan={5} className="px-8 py-8 bg-white/5" />
                      </tr>
                    ))
                ) : filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <tr
                      key={user._id}
                      className="group hover:bg-white/2 transition-colors"
                    >
                      <td className="px-8 py-6 text-zinc-500 font-mono text-xs">
                        {user._id.slice(-8)}
                      </td>
                      <td className="px-8 py-6 font-semibold">{user.name}</td>
                      <td className="px-8 py-6 text-zinc-400 text-sm">
                        {new Date(user.enteredAt).toLocaleString("bn-BD", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                      <td className="px-8 py-6">
                        <button
                          onClick={() =>
                            updateStatus(user._id, user.eidiStatus)
                          }
                          className="transition-transform active:scale-95 group/status"
                        >
                          {user.eidiStatus === "sent" ? (
                            <span className="px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-emerald-500/20 transition-all">
                              Sent 🎁
                              <RefreshCcw
                                size={10}
                                className="group-hover/status:rotate-180 transition-transform duration-500"
                              />
                            </span>
                          ) : (
                            <span
                              className={`px-4 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all ${
                                user.proof
                                  ? "bg-amber-500/10 border-amber-500/30 text-amber-500 hover:bg-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.1)] animate-pulse"
                                  : "bg-zinc-800/50 border-white/5 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-400"
                              }`}
                            >
                              {user.proof ? "Review & Approve" : "Pending"}
                              <RefreshCcw
                                size={10}
                                className="group-hover/status:rotate-180 transition-transform duration-500"
                              />
                            </span>
                          )}
                        </button>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex items-center justify-end gap-3">
                          {user.proof && (
                            <button
                              onClick={() => setSelectedProof(user.proof!)}
                              className="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-tight hover:bg-blue-500/20 transition-all"
                            >
                              View Proof 📄
                            </button>
                          )}
                          <span className="px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold tracking-tight">
                            Verified
                          </span>
                          <button
                            onClick={() => deleteUser(user._id)}
                            className="p-2 text-zinc-600 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                            title="Delete User"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-8 py-20 text-center text-zinc-600"
                    >
                      {searchTerm
                        ? "No matching guests found."
                        : "No entries yet."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="p-8 border-t border-white/5 text-center">
            <p className="text-zinc-600 text-[10px] uppercase font-bold tracking-[0.2em]">
              End of list &bull; Secure connection active
            </p>
          </div>
        </div>

        {/* Proof Viewer Modal */}
        {selectedProof && (
          <div
            className="fixed inset-0 z-100 bg-black/90 backdrop-blur-xl flex items-center justify-center p-6"
            onClick={() => setSelectedProof(null)}
          >
            <div
              className="relative max-w-2xl w-full bg-zinc-900 border border-white/10 rounded-[32px] overflow-hidden shadow-2xl animate-in zoom-in duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 border-b border-white/5 flex items-center justify-between">
                <span className="text-sm font-bold uppercase tracking-widest text-zinc-500 px-4">
                  Proof of Payment
                </span>
                <button
                  onClick={() => setSelectedProof(null)}
                  className="p-2 hover:bg-white/5 rounded-full text-zinc-400 transition-all"
                >
                  <RefreshCcw size={20} className="rotate-45" />
                </button>
              </div>
              <div className="p-6 flex justify-center bg-black/40">
                <NextImage
                  src={selectedProof}
                  alt="Proof"
                  width={800}
                  height={1200}
                  className="max-h-[70vh] w-auto rounded-lg shadow-2xl object-contain"
                  unoptimized
                />
              </div>
              <div className="p-6 text-center">
                <button
                  onClick={() => setSelectedProof(null)}
                  className="px-8 py-3 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-all active:scale-95"
                >
                  Close Viewer
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
