

import { getAllCropsThreeFields } from "@/lib/api/crops";
import AddBatchCompo from "./_components/addBatchCompo";
import { CropThreeFieldsType } from "@/lib/types/cropType";

const AddBatchPage = async () => {
    const allCropsThreeFields: CropThreeFieldsType[] = await getAllCropsThreeFields();
    console.log("allCropsThreeFields",allCropsThreeFields);
    return (
        <div>
            
            <AddBatchCompo allCropsThreeFields={allCropsThreeFields}></AddBatchCompo>
            
        </div>
    );
};

export default AddBatchPage;

