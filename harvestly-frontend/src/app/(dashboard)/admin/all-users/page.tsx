

import { CalendarDays, ShieldCheck, Users } from "lucide-react";
import { getAllUsers } from "@/lib/api/users";
import { OperatorStatusSwitch } from "./_components/operator-status-switch";
import { RoleFilter } from "./_components/role-filter";
import { UserType } from "@/lib/types/userType";


interface AllUsersPageProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}


const roleStyles: Record<UserType["userRole"], string> = {
    user: "border-sky-200 bg-sky-50 text-sky-700",
    operator: "border-emerald-200 bg-emerald-50 text-emerald-700",
    admin: "border-amber-200 bg-amber-50 text-amber-700",
};

const formatDate = (value: string) =>
    new Date(value).toLocaleDateString("en-US", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });


const UserAvatar = ({ user, size }: { user: UserType; size: "sm" | "lg" }) => (
    <div
        role="img"
        aria-label={user.name}
        className={`grid shrink-0 place-items-center rounded-xl border border-emerald-100 bg-emerald-50 bg-cover bg-center text-xs font-bold text-emerald-700 ring-2 ring-emerald-50 ${size === "lg" ? "size-14" : "size-11"}`}
        style={user.image ? { backgroundImage: `url("${user.image}")` } : undefined}
    >
    </div>
);

const AllUsersPage = async ({ searchParams }: AllUsersPageProps) => {
    const queryObject = await searchParams;
    // console.log("deko",queryObject);
    const query = new URLSearchParams(queryObject as Record<string, string>).toString();
    // console.log("query from searchParams", query);

    const allUsers: UserType[] = await getAllUsers(query);
    const userRole = "admin";

    return (
        <section className="mx-auto w-full max-w-6xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            {/* Eyebrow */}
            <div className="mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-amber-700 uppercase">
                    <ShieldCheck className="size-3.5" aria-hidden="true" />
                    {userRole} Dashboard
                </span>
            </div>

            {/* Header */}
            <div className="flex flex-col gap-3 pb-8 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-xl font-extrabold tracking-tight text-stone-900 sm:text-2xl">
                        Manage Users
                    </h1>
                    <p className="text-xs text-stone-500 sm:text-sm">
                        {allUsers.length} {allUsers.length === 1 ? "user" : "users"} listed
                    </p>
                </div>

                <RoleFilter />
            </div>

            {allUsers.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/40 px-6 py-14 text-center">
                    <span className="grid size-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-600">
                        <Users className="size-6" aria-hidden="true" />
                    </span>
                    <h2 className="mt-3 text-base font-bold text-stone-900">
                        No users found
                    </h2>
                    <p className="mt-1 text-sm text-stone-500">
                        There are no registered users to display yet.
                    </p>
                </div>
            ) : (
                <>
                    {/* Desktop Table */}
                    <div className="hidden overflow-x-auto rounded-2xl border border-emerald-200/80 bg-white shadow-sm shadow-emerald-900/5 lg:block">
                        <table className="w-full min-w-180 text-left text-sm">
                            <thead className="bg-linear-to-r from-emerald-600 to-teal-600 text-xs font-bold tracking-wider text-white uppercase">
                                <tr>
                                    <th className="px-4 py-4">User</th>
                                    <th className="px-4 py-4">District</th>
                                    <th className="px-4 py-4">Role</th>
                                    <th className="px-4 py-4">Joined Date</th>
                                    <th className="px-4 py-4">Verification Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-emerald-100/70">
                                {allUsers.map((user) => (
                                    <tr
                                        key={user._id}
                                        className="transition-colors even:bg-emerald-50/25 hover:bg-emerald-50/70"
                                    >
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                <UserAvatar user={user} size="sm" />
                                                <div className="min-w-0">
                                                    <p className="font-bold text-stone-900">
                                                        {user.name}
                                                    </p>
                                                    <p className="text-xs text-stone-500">
                                                        {user.email}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-stone-700">
                                            {user.district || "Not given"}
                                        </td>
                                        <td className="px-4 py-3">
                                            <span
                                                className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${roleStyles[user.userRole] ?? "border-stone-200 bg-stone-100 text-stone-700"}`}
                                            >
                                                {user.userRole}
                                            </span>
                                        </td>

                                        <td className="px-4 py-3 whitespace-nowrap text-stone-700">
                                            {formatDate(user.createdAt)}
                                        </td>
                                        <td className="px-4 py-3">
                                            {user.userRole === "operator" ? (
                                                <OperatorStatusSwitch user={user} />
                                            ) : (
                                                <span className="text-xs text-stone-500">Not Applicable</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile & Tablet Cards */}
                    <div className="grid gap-4 lg:hidden">
                        {allUsers.map((user) => {
                            const isOperator = user.userRole === "operator";
                            const isVerified = Boolean(user.isVerified);
                            const borderClass = isOperator
                                ? isVerified
                                    ? "border-t-emerald-500"
                                    : "border-t-rose-400"
                                : "border-t-sky-400";
                            const footerClass = isOperator
                                ? isVerified
                                    ? "border-emerald-100 bg-emerald-50/40"
                                    : "border-rose-100 bg-rose-50/35"
                                : "border-sky-100 bg-sky-50/30";

                            return (
                                <article
                                    key={user._id}
                                    className={`overflow-hidden rounded-2xl border border-stone-200 border-t-4 bg-white shadow-sm ${borderClass}`}
                                >
                                    <div className="flex items-start gap-3 p-4">
                                        <UserAvatar user={user} size="lg" />
                                        <div className="min-w-0 flex-1">
                                            <h2 className="truncate text-sm font-bold text-stone-900">
                                                {user.name}
                                            </h2>
                                            <p className="truncate text-xs text-stone-500">
                                                {user.email}
                                            </p>
                                            <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs">
                                                <span
                                                    className={`rounded-full border px-2 py-0.5 font-semibold capitalize ${roleStyles[user.userRole] ?? "border-stone-200 bg-stone-100 text-stone-700"}`}
                                                >
                                                    {user.userRole}
                                                </span>
                                                <span className="text-xs text-stone-600">
                                                    {user.district || "Not given"}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div
                                        className={`flex flex-wrap items-center justify-between gap-2 border-t px-4 py-3 ${footerClass}`}
                                    >
                                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600">
                                            <CalendarDays className="size-3.5 text-emerald-600" aria-hidden="true" />
                                            Joined {formatDate(user.createdAt)}
                                        </span>
                                        {isOperator ? (
                                            <OperatorStatusSwitch user={user} />
                                        ) : (
                                            <span className="text-xs text-stone-500">Not Applicable</span>
                                        )}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </>
            )}
        </section>
    );
};

export default AllUsersPage;
