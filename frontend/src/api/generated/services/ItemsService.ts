/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateItemRequest } from '../models/CreateItemRequest';
import type { Item } from '../models/Item';
import type { ItemListResponse } from '../models/ItemListResponse';
import type { UpdateItemRequest } from '../models/UpdateItemRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ItemsService {
    /**
     * Get a paginated list of items
     * @param page Page number (1-based)
     * @param limit Number of items per page
     * @returns ItemListResponse Paginated list of items
     * @throws ApiError
     */
    public static listItems(
        page: number = 1,
        limit: number = 10,
    ): CancelablePromise<ItemListResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/items',
            query: {
                'page': page,
                'limit': limit,
            },
            errors: {
                500: `Internal server error`,
            },
        });
    }
    /**
     * Create a new item
     * @param requestBody
     * @returns Item Item created successfully
     * @throws ApiError
     */
    public static createItem(
        requestBody: CreateItemRequest,
    ): CancelablePromise<Item> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/items',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Bad request – validation error`,
                500: `Internal server error`,
            },
        });
    }
    /**
     * Get a single item by ID
     * @param id Item ID
     * @returns Item Item found
     * @throws ApiError
     */
    public static getItemById(
        id: string,
    ): CancelablePromise<Item> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/items/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `Item not found`,
                500: `Internal server error`,
            },
        });
    }
    /**
     * Partially update an existing item
     * @param id Item ID
     * @param requestBody
     * @returns Item Item updated successfully
     * @throws ApiError
     */
    public static updateItem(
        id: string,
        requestBody: UpdateItemRequest,
    ): CancelablePromise<Item> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/items/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Bad request – validation error`,
                404: `Item not found`,
                500: `Internal server error`,
            },
        });
    }
    /**
     * Delete an item by ID
     * @param id Item ID
     * @returns void
     * @throws ApiError
     */
    public static deleteItem(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/items/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `Item not found`,
                500: `Internal server error`,
            },
        });
    }
}
