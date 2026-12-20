

import { requireRole } from "@/lib/core/server";

const BuyerLayout = async ({ children }: { children: React.ReactNode }) => {
    await requireRole("buyer");
    return children;
};

export default BuyerLayout;
