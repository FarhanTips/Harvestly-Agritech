

import { requireRole } from "@/lib/core/server";

const OperatorLayout = async ({ children }: { children: React.ReactNode }) => {
    await requireRole("operator");
    return children;
};

export default OperatorLayout;
