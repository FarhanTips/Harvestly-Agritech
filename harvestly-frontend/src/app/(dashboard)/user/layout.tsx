

import { requireRole } from "@/lib/core/server";

const UserLayout = async ({ children }: { children: React.ReactNode }) => {
    await requireRole("user");
    return children;
};

export default UserLayout;
