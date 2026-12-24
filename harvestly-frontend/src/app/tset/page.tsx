

import { getJwtToken } from '@/lib/core/server';
import React from 'react';

const page = async () => {
    const token = await getJwtToken();
    console.log("token jwt", token)
    return (
        <div>
            
        </div>
    );
};

export default page;