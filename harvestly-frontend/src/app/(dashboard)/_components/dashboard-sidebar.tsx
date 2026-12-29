

import { ShieldCheck, Store, UserRound } from "lucide-react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, } from "@/components/ui/sidebar";
import { getSession } from "@/lib/core/server";
import { type DashboardRole, DashboardSidebarNav } from "./dashboard-sidebar-nav";

const roleMeta = {
    user: {
        label: "Buyer workspace",
        icon: UserRound,
        badgeBg: "bg-teal-100 text-teal-800 border-teal-200",
        dot: "bg-teal-600",
    },
    operator: {
        label: "Operator workspace",
        icon: Store,
        badgeBg: "bg-emerald-100 text-emerald-800 border-emerald-200",
        dot: "bg-emerald-600",
    },
    admin: {
        label: "Admin workspace",
        icon: ShieldCheck,
        badgeBg: "bg-green-100 text-green-800 border-green-200",
        dot: "bg-green-600",
    },
};

export async function DashboardSidebar() {
    const session = await getSession();

    if (!session) {
        return null;
    }

    const role = session.user.userRole as DashboardRole;
    const {
        label: roleLabel,
        icon: RoleIcon,
        badgeBg,
        dot,
    } = roleMeta[role] ?? roleMeta.user;
    const initial = session.user.name?.charAt(0).toUpperCase() || "U";
    const image = session.user.image;

    return (
        <Sidebar
            collapsible="offcanvas"
            className="border-emerald-100 bg-emerald-50/40 **:data-[slot=sidebar-inner]:bg-emerald-50/40"
            style={
                {
                    "--sidebar": "oklch(0.985 0.006 155)",
                    "--sidebar-foreground": "oklch(0.32 0.02 155)",
                    "--sidebar-accent": "oklch(0.96 0.03 155)",
                    "--sidebar-accent-foreground": "oklch(0.52 0.14 160)",
                    "--sidebar-border": "oklch(0.91 0.012 155)",
                    "--sidebar-ring": "oklch(0.68 0.15 160)",
                } as React.CSSProperties
            }
        >
            <SidebarHeader className="gap-3.5 px-3 pt-4 pb-2">

                {/* Solid Workspace Role Card */}
                <div className="flex items-center gap-2.5 rounded-xl border border-stone-200 bg-white p-2.5 shadow-2xs group-data-[collapsible=icon]:hidden">
                    <span
                        className={`grid size-8 shrink-0 place-items-center rounded-lg border ${badgeBg}`}
                    >
                        <RoleIcon className="size-4" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                            <span className={`size-1.5 rounded-full ${dot}`} aria-hidden="true" />
                            <p className="text-[9px] font-bold tracking-[0.14em] text-emerald-700/70 uppercase">
                                Workspace
                            </p>
                        </div>
                        <p className="mt-0.5 truncate text-xs font-bold text-stone-900">
                            {roleLabel}
                        </p>
                    </div>
                </div>
            </SidebarHeader>

            <SidebarContent className="px-1">
                <SidebarGroup className="p-2">
                    <SidebarGroupLabel className="px-2 text-[10px] font-bold tracking-[0.16em] text-emerald-700/70 uppercase">
                        Menu
                    </SidebarGroupLabel>

                    <DashboardSidebarNav role={role} />
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter className="gap-1 border-t border-emerald-100 bg-emerald-50/40 p-3">
                <div className="group flex items-center gap-2.5 rounded-xl  p-2.5 shadow-2xs transition-colors duration-200 hover:border-emerald-200 hover:bg-emerald-50">
                    <span
                        className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-linear-to-br from-emerald-700 to-teal-900 bg-cover bg-center text-xs font-bold text-emerald-50 ring-2 ring-emerald-100"
                        style={image ? { backgroundImage: `url(${image})` } : undefined}
                    >
                        {!image && initial}
                    </span>

                    <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-stone-900">
                            {session.user.name}
                        </p>
                        <p className="truncate text-[10px] text-stone-500">
                            {session.user.email}
                        </p>
                    </div>
                </div>
            </SidebarFooter>
        </Sidebar>
    );
}
