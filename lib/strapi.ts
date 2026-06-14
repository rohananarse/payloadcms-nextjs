/**
 * Strapi API Client
 * Handles all communication with the Strapi CMS backend
 */

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
// eslint-disable-next-line
const STRAPI_TOKEN = process.env.NEXT_PUBLIC_STRAPI_TOKEN || '';

export interface StrapiError {
    status: number;
    message: string;
    error?: any;
}

export interface StrapiMeta {
    pagination?: {
        start: number;
        limit: number;
        total: number;
    };
}

export interface StrapiResponse<T> {
    data: T | T[];
    meta?: StrapiMeta;
}

/**
 * Build query parameters for Strapi API
 */
function appendParam(queryParams: URLSearchParams, key: string, value: any): void {
    if (value === undefined || value === null) return;

    if (Array.isArray(value)) {
        value.forEach((item, index) => appendParam(queryParams, `${key}[${index}]`, item));
    } else if (typeof value === 'object') {
        Object.entries(value).forEach(([childKey, childValue]) =>
            appendParam(queryParams, `${key}[${childKey}]`, childValue)
        );
    } else {
        queryParams.append(key, String(value));
    }
}

/**
 * Build query parameters for Strapi API using its bracket-notation syntax,
 * e.g. { filters: { published: { $eq: true } } } -> filters[published][$eq]=true
 */
function buildQueryParams(params?: Record<string, any>): string {
    if (!params) return '';

    const queryParams = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => appendParam(queryParams, key, value));

    const query = queryParams.toString();
    return query ? `?${query}` : '';
}

/**
 * Fetch data from Strapi API with proper headers
 */
export async function fetchFromStrapi<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<StrapiResponse<T>> {
    const url = `${STRAPI_URL}/api${endpoint}`;

    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
    };

    if (STRAPI_TOKEN) {
        headers['Authorization'] = `Bearer ${STRAPI_TOKEN}`;
    }

    try {
        // Forward Next.js `next` options if provided (for ISR)
        const response = await fetch(url, {
            ...options,
            headers,
        } as RequestInit & { next?: any });

        if (!response.ok) {
            throw {
                status: response.status,
                message: `Strapi API Error: ${response.status}`,
                error: await response.json().catch(() => null),
            };
        }

        return await response.json();
    } catch (error) {
        console.error(`Error fetching from Strapi (${endpoint}):`, error);
        throw error;
    }
}

/**
 * Fetch all items from a collection with pagination and filtering
 */
export async function fetchCollection<T>(
    collectionName: string,
    params?: {
        populate?: string | string[];
        sort?: string | string[];
        filters?: Record<string, any>;
        pagination?: {
            page?: number;
            pageSize?: number;
            start?: number;
            limit?: number;
        };
        fields?: string[];
    }
): Promise<T[]> {
    const queryParams: Record<string, any> = {};

    if (params?.populate) {
        queryParams.populate = Array.isArray(params.populate)
            ? params.populate.join(',')
            : params.populate;
    }

    if (params?.sort) {
        queryParams.sort = Array.isArray(params.sort)
            ? params.sort.join(',')
            : params.sort;
    }

    if (params?.filters) {
        queryParams.filters = params.filters;
    }

    if (params?.pagination) {
        if (params.pagination.page !== undefined && params.pagination.pageSize !== undefined) {
            queryParams.pagination = {
                page: params.pagination.page,
                pageSize: params.pagination.pageSize,
            };
        } else if (params.pagination.start !== undefined && params.pagination.limit !== undefined) {
            queryParams.pagination = {
                start: params.pagination.start,
                limit: params.pagination.limit,
            };
        }
    }

    if (params?.fields) {
        queryParams.fields = params.fields.join(',');
    }

    const queryString = buildQueryParams(queryParams);
    const endpoint = `/${collectionName}${queryString}`;

    try {
        // Allow caller to pass fetch options via params.fetchOptions (e.g., next.revalidate)
        // @ts-ignore - dynamic fetch options allowed in Next.js
        const fetchOptions: RequestInit = (params as any)?.fetchOptions || {};
        const response = await fetchFromStrapi<T[]>(endpoint, fetchOptions as RequestInit);
        return Array.isArray(response.data) ? (response.data as T[]) : [];
    } catch (error) {
        console.error(`Error fetching collection ${collectionName}:`, error);
        return [];
    }
}

/**
 * Fetch a single item by ID
 */
export async function fetchItem<T>(
    collectionName: string,
    id: string | number,
    params?: {
        populate?: string | string[];
        fields?: string[];
    }
): Promise<T | null> {
    const queryParams: Record<string, any> = {};

    if (params?.populate) {
        queryParams.populate = Array.isArray(params.populate)
            ? params.populate.join(',')
            : params.populate;
    }

    if (params?.fields) {
        queryParams.fields = params.fields.join(',');
    }

    const queryString = buildQueryParams(queryParams);
    const endpoint = `/${collectionName}/${id}${queryString}`;

    try {
        const response = await fetchFromStrapi<T>(endpoint);
        return (response.data as T) || null;
    } catch (error) {
        console.error(`Error fetching item ${id} from ${collectionName}:`, error);
        return null;
    }
}

/**
 * Get Strapi URL for media files
 */
export function getStrapiMediaUrl(path: string | { url?: string; id?: number }): string {
    if (!path) return '';

    if (typeof path === 'object') {
        if (path.url) {
            return path.url.startsWith('http') ? path.url : `${STRAPI_URL}${path.url}`;
        }
        return '';
    }

    if (path.startsWith('http')) return path;
    return `${STRAPI_URL}${path}`;
}

export default {
    fetchFromStrapi,
    fetchCollection,
    fetchItem,
    getStrapiMediaUrl,
};
