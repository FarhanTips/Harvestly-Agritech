

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, CreditCard, Package, PlusCircle, ReceiptText, Sprout, User, UserRound, Users } from "lucide-react";

import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const menuItemsByRole = {
    user: [
        { name: "My Orders", url: "/user/my-orders", icon: ClipboardList },
        { name: "Payment History", url: "/user/payments", icon: CreditCard },
        { name: "Profile", url: "/profile", icon: UserRound },
    ],
    operator: [
        { name: "Add Batch", url: "/operator/addBatch", icon: PlusCircle },
        { name: "My Batches", url: "/operator/my-batches", icon: Package },
        { name: "My Profile", url: "/profile", icon: User },
    ],
    admin: [
        { name: "Manage Crops", url: "/admin/crops", icon: Sprout },
        { name: "All Batches", url: "/admin/all-batches", icon: Package },
        { name: "Manage Users", url: "/admin/all-users", icon: Users },
        { name: "Transactions", url: "/admin/transactions", icon: ReceiptText },
        { name: "My Profile", url: "/profile", icon: User },
    ],
};

export type DashboardRole = keyof typeof menuItemsByRole;

export function DashboardSidebarNav({ role }: { role: DashboardRole }) {
    const pathname = usePathname();
    const items = menuItemsByRole[role] ?? menuItemsByRole.user;

    return (
        <SidebarMenu className="gap-1.5">
            {items.map(({ name, url, icon: Icon }) => {
                const active = pathname === url || pathname.startsWith(`${url}/`);

                return (
                    <SidebarMenuItem key={name}>
                        <SidebarMenuButton
                            render={<Link href={url} aria-current={active ? "page" : undefined} />}
                            isActive={active}
                            className={cn(
                                "h-10 gap-3 rounded-xl px-2.5 text-[13px] font-semibold text-stone-600 transition-all duration-200",
                                "hover:bg-orange-50/80 hover:text-orange-700",
                                "data-active:bg-linear-to-r data-active:from-orange-50 data-active:to-amber-50/80 data-active:text-orange-700 data-active:shadow-sm data-active:ring-1 data-active:ring-orange-200/70"
                            )}
                        >
                            <span
                                className={cn(
                                    "grid size-8 shrink-0 place-items-center rounded-lg transition-colors duration-200",
                                    active
                                        ? "bg-linear-to-br from-orange-500 to-amber-400 text-white shadow-sm shadow-orange-500/25"
                                        : "bg-stone-100/80 text-stone-500 group-hover/menu-button:bg-orange-100/80 group-hover/menu-button:text-orange-600"
                                )}
                            >
                                <Icon className="size-4" aria-hidden="true" />
                            </span>

                            <span className="truncate">{name}</span>

                            {active && (
                                <span
                                    className="ml-auto size-1.5 shrink-0 rounded-full bg-orange-500 ring-4 ring-orange-100"
                                    aria-hidden="true"
                                />
                            )}
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                );
            })}
        </SidebarMenu>
    );
}
