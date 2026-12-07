import React from "react";

export interface serviceDT {
    id: number;
    slug: string;
    title: string;
    image?: string,
    description: string,
    icon?: () => React.ReactNode;
    delay?: string;
    year?: string;
}