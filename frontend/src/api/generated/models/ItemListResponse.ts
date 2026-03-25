/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Item } from './Item';
/**
 * Paginated list response for items
 */
export type ItemListResponse = {
    /**
     * Array of items for the current page
     */
    data: Array<Item>;
    /**
     * Total number of items across all pages
     */
    total?: number;
    /**
     * Current page number (1-based)
     */
    page?: number;
    /**
     * Number of items per page
     */
    pageSize?: number;
};

