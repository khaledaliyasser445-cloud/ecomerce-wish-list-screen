import {Metadata} from "../common/MetaData.ts";

export interface CategoriesResponse {
    results: number
    metadata: Metadata
    data: Category[]
}


///Category - Brand - Subcategory
export interface Category {
    _id: string;
    name: string;
    slug: string;
    image: string;
    createdAt: string;
    updatedAt: string;
    category?: string;
}

