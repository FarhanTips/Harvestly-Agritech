

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, CreditCard, LayoutDashboard, MessageCircle, Package, PlusCircle, ReceiptText, Sprout, UserRound, Users } from "lucide-react";

import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const menuItemsByRole = {
    user: [
        { name: "Overview", url: "/user", icon: LayoutDashboard },
        { name: "My Orders", url: "/user/my-orders", icon: ClipboardList },
        { name: "Payment History", url: "/user/payments", icon: CreditCard },
        { name: "Chat", url: "/chat", icon: MessageCircle },
        { name: "Profile", url: "/profile", icon: UserRound },
    ],
    operator: [
        { name: "Overview", url: "/operator", icon: LayoutDashboard },
        { name: "Add Batch", url: "/operator/addBatch", icon: PlusCircle },
        { name: "My Batches", url: "/operator/my-batches", icon: Package },
        { name: "Chat", url: "/chat", icon: MessageCircle },
        { name: "My Profile", url: "/profile", icon: UserRound },
    ],
    admin: [
        { name: "Overview", url: "/admin", icon: LayoutDashboard },
        { name: "Manage Crops", url: "/admin/crops", icon: Sprout },
        { name: "All Batches", url: "/admin/all-batches", icon: Package },
        { name: "Manage Users", url: "/admin/all-users", icon: Users },
        { name: "Transactions", url: "/admin/transactions", icon: ReceiptText },
        { name: "Chat", url: "/chat", icon: MessageCircle },
        { name: "My Profile", url: "/profile", icon: UserRound },
    ],
};

export type DashboardRole = keyof typeof menuItemsByRole;

export function DashboardSidebarNav({ role }: { role: DashboardRole }) {
    const pathname = usePathname();
    const items = menuItemsByRole[role] ?? menuItemsByRole.user;

    return (
        <SidebarMenu className="gap-1.5">
            {items.map(({ name, url, icon: Icon }) => {
                const active = pathname === url;

                return (
                    <SidebarMenuItem key={name}>
                        <SidebarMenuButton
                            render={<Link href={url} aria-current={active ? "page" : undefined} />}
                            isActive={active}
                            className={cn(
                                "h-10 gap-3 rounded-xl px-2.5 text-[13px] font-semibold text-stone-600 transition-all duration-200",
                                "hover:bg-emerald-50/80 hover:text-emerald-700",
                                "data-active:bg-linear-to-r data-active:from-emerald-50 data-active:to-teal-50/80 data-active:text-emerald-700 data-active:shadow-sm data-active:ring-1 data-active:ring-emerald-200/70"
                            )}
                        >
                            <span
                                className={cn(
                                    "grid size-8 shrink-0 place-items-center rounded-lg transition-colors duration-200",
                                    active
                                        ? "bg-linear-to-br from-emerald-500 to-teal-400 text-white shadow-sm shadow-emerald-500/25"
                                        : "bg-stone-100/80 text-stone-500 group-hover/menu-button:bg-emerald-100/80 group-hover/menu-button:text-emerald-600"
                                )}
                            >
                                <Icon className="size-4" aria-hidden="true" />
                            </span>

                            <span className="truncate">{name}</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                );
            })}
        </SidebarMenu>
    );
}
