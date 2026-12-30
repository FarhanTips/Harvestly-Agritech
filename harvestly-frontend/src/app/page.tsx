import Banner from "@/components/shared/banner";
// import DynamicBatches from "@/components/shared/dynamicBatches";
import HowItWorks from "@/components/shared/howItWorks";
import WhyBuyFromFarmers from "@/components/shared/whyBuyFromFarmers";

export default function Home() {
    return (
        <main className="flex-1 bg-emerald-50/40 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.10),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(5,150,105,0.08),transparent_45%)]">
            <Banner />
            <HowItWorks />
            {/* <DynamicBatches /> */}
            <WhyBuyFromFarmers />
        </main>
    );
}
