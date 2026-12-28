"use client";

import { useCallback, useEffect, useState } from "react";
import {
  HiOutlineExclamationCircle,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineKey,
  HiOutlineLockClosed,
  HiOutlinePlus,
  HiOutlineShieldCheck,
  HiOutlineTrash,
  HiOutlineUserCircle,
} from "react-icons/hi2";
import {
  addAllowedUser,
  changeAdminPassword,
  getAdminUsers,
  removeAllowedUser,
  revokeAdminUser,
  type ApiAllowedUser,
  type ApiRegisteredUser,
} from "@/lib/api";
import SlideOverDrawer from "@/components/admin/SlideOverDrawer";
import { formatBlogDate } from "@/lib/portfolio-mapper";

type Props = {
  currentUserEmail?: string;
  showToast: (type: "success" | "error", text: string) => void;
  onCountChange?: () => void;
};

const OWNER_EMAIL = "samin990bd@gmail.com";

const inputCls =
  "w-full rounded-xl border border-white/10 bg-[#1e293b]/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400";
const labelCls =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300";

function isOwnerEmail(email?: string, flag?: boolean): boolean {
  return Boolean(flag) || (email || "").trim().toLowerCase() === OWNER_EMAIL;
}

export default function UsersTab({
  currentUserEmail,
  showToast,
  onCountChange,
}: Props) {
  const [allowedUsers, setAllowedUsers] = useState<ApiAllowedUser[]>([]);
  const [registeredUsers, setRegisteredUsers] = useState<ApiRegisteredUser[]>(
    [],
  );
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  // Change Password modal state
  const [pwdModalOpen, setPwdModalOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [revokeOtherSessions, setRevokeOtherSessions] = useState(true);
  const [showCurrentPwd, setShowCurrentPwd] = useState(false);
  const [showNewPwd, setShowNewPwd] = useState(false);
  const [pwdError, setPwdError] = useState<string | null>(null);
  const [changingPwd, setChangingPwd] = useState(false);

  const loadUsers = useCallback(async () => {
    try {
      const data = await getAdminUsers();
      setAllowedUsers(data.allowedUsers);
      setRegisteredUsers(data.registeredUsers);
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to load access list.",
      );
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    let active = true;
    getAdminUsers()
      .then((data) => {
        if (active) {
          setAllowedUsers(data.allowedUsers);
          setRegisteredUsers(data.registeredUsers);
        }
      })
      .catch((err) => {
        if (active) {
          showToast(
            "error",
            err instanceof Error ? err.message : "Failed to load access list.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [showToast]);

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload: { email: string; name?: string; password?: string } = {
        email: email.trim().toLowerCase(),
      };
      if (name.trim()) payload.name = name.trim();
      if (password.trim()) payload.password = password;

      await addAllowedUser(payload);
      showToast("success", `Access granted to ${payload.email}.`);
      setEmail("");
      setName("");
      setPassword("");
      setModalOpen(false);
      await loadUsers();
      onCountChange?.();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to add allowed user.",
      );
    } finally {
      setSaving(false);
    }
  };

  const resetPasswordModal = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setRevokeOtherSessions(true);
    setShowCurrentPwd(false);
    setShowNewPwd(false);
    setPwdError(null);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwdError(null);

    if (newPassword.length < 8) {
      setPwdError("New password must be at least 8 characters long.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPwdError("New password and confirmation do not match.");
      return;
    }

    setChangingPwd(true);
    try {
      await changeAdminPassword({
        currentPassword,
        newPassword,
        revokeOtherSessions,
      });
      showToast("success", "Password updated successfully.");
      setPwdModalOpen(false);
      resetPasswordModal();
      await loadUsers();
    } catch (err) {
      setPwdError(
        err instanceof Error ? err.message : "Failed to change password.",
      );
    } finally {
      setChangingPwd(false);
    }
  };

  const handleRemoveAllowed = async (user: ApiAllowedUser) => {
    if (
      isOwnerEmail(user.email, user.isOwner) ||
      user.email.toLowerCase() === (currentUserEmail || "").toLowerCase()
    ) {
      return;
    }
    if (
      !window.confirm(
        `Remove "${user.email}" from allowed admins? Their active sessions will be invalidated.`,
      )
    ) {
      return;
    }
    try {
      await removeAllowedUser(user.email);
      showToast("success", `Removed access for ${user.email}.`);
      await loadUsers();
      onCountChange?.();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to remove user.",
      );
    }
  };

  const handleRevokeAccount = async (account: ApiRegisteredUser) => {
    if (
      isOwnerEmail(account.email, account.isOwner) ||
      account.email.toLowerCase() === (currentUserEmail || "").toLowerCase()
    ) {
      return;
    }
    if (
      !window.confirm(
        `Revoke access for "${account.email}"? This will immediately invalidate all active sessions and remove their login access.`,
      )
    ) {
      return;
    }
    try {
      await revokeAdminUser(account.email, true);
      showToast("success", `Revoked access for ${account.email}.`);
      await loadUsers();
      onCountChange?.();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to revoke account.",
      );
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Access &amp; Allowed Users
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Control which email addresses and accounts are authorized to access
            this Admin CMS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              resetPasswordModal();
              setPwdModalOpen(true);
            }}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-cyan-400/50 bg-cyan-400/10 px-4 text-xs font-semibold text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-400/20"
          >
            <HiOutlineKey size={15} />
            <span>Change Password</span>
          </button>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#00eeff] px-5 text-xs font-semibold text-[#0f172a] shadow-[0_0_18px_rgba(0,238,255,0.28)] transition hover:bg-[#00d4e6]"
          >
            <HiOutlinePlus size={16} />
            <span>Add Allowed User</span>
          </button>
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          <div className="h-32 animate-pulse rounded-2xl bg-[#1e293b]/50" />
          <div className="h-32 animate-pulse rounded-2xl bg-[#1e293b]/50" />
        </div>
      ) : (
        <>
          {/* Section 1: Allowed Emails / Admins */}
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <HiOutlineShieldCheck size={18} className="text-cyan-400" />
              <h2 className="text-base font-bold text-white">
                Allowed Emails / Admins ({allowedUsers.length})
              </h2>
            </div>

            {allowedUsers.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/15 bg-[#1e293b]/30 p-6 text-sm text-slate-400">
                No allowed emails returned by the backend.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {allowedUsers.map((entry) => {
                  const owner = isOwnerEmail(entry.email, entry.isOwner);
                  const isSelf =
                    entry.email.toLowerCase() ===
                    (currentUserEmail || "").toLowerCase();
                  const locked = owner || isSelf;

                  return (
                    <div
                      key={entry._id || entry.id || entry.email}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#1e293b]/45 p-4"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="truncate text-sm font-bold text-white">
                            {entry.email}
                          </p>
                          {owner && (
                            <span className="rounded-full border border-cyan-400/45 bg-cyan-400/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                              Owner
                            </span>
                          )}
                          {isSelf && !owner && (
                            <span className="rounded-full border border-white/15 bg-white/[0.06] px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                              You
                            </span>
                          )}
                        </div>
                        {entry.name && (
                          <p className="mt-0.5 text-xs text-slate-400">
                            {entry.name}
                          </p>
                        )}
                      </div>

                      {locked ? (
                        <span
                          title={
                            owner
                              ? "Owner account cannot be deleted"
                              : "Cannot remove your own active account"
                          }
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-500"
                        >
                          <HiOutlineLockClosed size={15} />
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleRemoveAllowed(entry)}
                          title="Remove allowed user"
                          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-red-400/30 bg-red-500/10 text-red-300 transition hover:border-red-400 hover:bg-red-500/20"
                        >
                          <HiOutlineTrash size={15} />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Section 2: Registered Accounts */}
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <HiOutlineUserCircle size={18} className="text-cyan-400" />
              <h2 className="text-base font-bold text-white">
                Registered Accounts ({registeredUsers.length})
              </h2>
            </div>

            {registeredUsers.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/15 bg-[#1e293b]/30 p-6 text-sm text-slate-400">
                No registered admin accounts found.
              </div>
            ) : (
              <div className="space-y-3">
                {registeredUsers.map((account) => {
                  const owner = isOwnerEmail(account.email, account.isOwner);
                  const isSelf =
                    account.email.toLowerCase() ===
                    (currentUserEmail || "").toLowerCase();
                  const locked = owner || isSelf;

                  return (
                    <div
                      key={account._id || account.id || account.email}
                      className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#1e293b]/45 p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-bold text-white">
                            {account.name || "Admin User"}
                          </h3>
                          {owner && (
                            <span className="rounded-full border border-cyan-400/45 bg-cyan-400/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                              Owner
                            </span>
                          )}
                          {isSelf && (
                            <span className="rounded-full border border-emerald-400/35 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                              Current Session
                            </span>
                          )}
                          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium text-slate-300">
                            {typeof account.activeSessionCount === "number"
                              ? `${account.activeSessionCount} active session${account.activeSessionCount === 1 ? "" : "s"}`
                              : "Active"}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-300">
                          {account.email}
                        </p>
                        {account.createdAt && (
                          <p className="mt-1 text-[11px] text-slate-400">
                            Joined {formatBlogDate(account.createdAt)}
                          </p>
                        )}
                      </div>

                      {locked ? (
                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-slate-400">
                          <HiOutlineLockClosed size={13} />
                          <span>Protected</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleRevokeAccount(account)}
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-red-400/35 bg-red-500/10 px-4 py-1.5 text-xs font-semibold text-red-300 transition hover:border-red-400 hover:bg-red-500/20"
                        >
                          <HiOutlineTrash size={14} />
                          <span>Revoke Access</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </>
      )}

      <SlideOverDrawer
        open={modalOpen}
        title="Add Allowed User"
        subtitle="Whitelist an email address and optionally set a password to create their login immediately."
        saving={saving}
        saveLabel="Grant Access"
        onClose={() => setModalOpen(false)}
        onSubmit={handleAddUser}
      >
        <div>
          <label className={labelCls}>Email Address</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="teammate@example.com"
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>Name (Optional)</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Morgan"
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>Initial Password (Optional)</label>
          <input
            type="password"
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Min 8 characters to create login immediately"
            className={inputCls}
          />
          <p className="mt-1.5 text-[11px] text-slate-400">
            Leave blank to only whitelist the email, or provide a password to
            create their Better Auth admin account immediately.
          </p>
        </div>
      </SlideOverDrawer>

      <SlideOverDrawer
        open={pwdModalOpen}
        title="Change Password"
        subtitle={
          currentUserEmail
            ? `Update password for ${currentUserEmail}`
            : "Update your admin account password."
        }
        saving={changingPwd}
        saveLabel="Update Password"
        onClose={() => {
          setPwdModalOpen(false);
          resetPasswordModal();
        }}
        onSubmit={handleChangePassword}
      >
        <div>
          <label className={labelCls}>Current Password</label>
          <div className="relative">
            <input
              type={showCurrentPwd ? "text" : "password"}
              required
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => {
                setPwdError(null);
                setCurrentPassword(e.target.value);
              }}
              placeholder="Enter current password"
              className={`${inputCls} pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowCurrentPwd((v) => !v)}
              aria-label={
                showCurrentPwd ? "Hide current password" : "Show current password"
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 transition hover:text-cyan-300"
            >
              {showCurrentPwd ? (
                <HiOutlineEyeSlash size={18} />
              ) : (
                <HiOutlineEye size={18} />
              )}
            </button>
          </div>
        </div>

        <div>
          <label className={labelCls}>New Password</label>
          <div className="relative">
            <input
              type={showNewPwd ? "text" : "password"}
              required
              minLength={8}
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => {
                setPwdError(null);
                setNewPassword(e.target.value);
              }}
              placeholder="Minimum 8 characters"
              className={`${inputCls} pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowNewPwd((v) => !v)}
              aria-label={
                showNewPwd ? "Hide new password" : "Show new password"
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 transition hover:text-cyan-300"
            >
              {showNewPwd ? (
                <HiOutlineEyeSlash size={18} />
              ) : (
                <HiOutlineEye size={18} />
              )}
            </button>
          </div>
        </div>

        <div>
          <label className={labelCls}>Confirm New Password</label>
          <input
            type={showNewPwd ? "text" : "password"}
            required
            minLength={8}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => {
              setPwdError(null);
              setConfirmPassword(e.target.value);
            }}
            placeholder="Re-enter new password"
            className={inputCls}
          />
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-slate-200">
          <input
            type="checkbox"
            checked={revokeOtherSessions}
            onChange={(e) => setRevokeOtherSessions(e.target.checked)}
            className="h-4 w-4 accent-[#00eeff]"
          />
          <span>Sign out other active sessions</span>
        </label>

        {pwdError && (
          <div className="flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
            <HiOutlineExclamationCircle size={16} className="shrink-0" />
            <span>{pwdError}</span>
          </div>
        )}
      </SlideOverDrawer>
    </div>
  );
}
