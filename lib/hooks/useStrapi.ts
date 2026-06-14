/**
 * React hooks for fetching Strapi data
 */
'use client';

import { useEffect, useState } from 'react';
import { fetchCollection, fetchItem, StrapiError } from '@/lib/strapi';

export interface UseFetchOptions {
    revalidate?: number;
    skip?: boolean;
}

/**
 * Hook to fetch a collection from Strapi
 */
export function useCollection<T>(
    collectionName: string,
    // eslint-disable-next-line
    params?: any
) {
    const [data, setData] = useState<T[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<StrapiError | null>(null);

    useEffect(() => {
        if (params?.skip) return;

        const controller = new AbortController();

        const fetchData = async () => {
            try {
                setLoading(true);
                const result = await fetchCollection<T>(collectionName, params);
                setData(result);
                setError(null);
            } catch (err) {
                setError(err as StrapiError);
                setData([]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();

        return () => controller.abort();
    }, [collectionName, params?.skip]);

    return { data, loading, error };
}

/**
 * Hook to fetch a single item from Strapi
 */
export function useItem<T>(
    collectionName: string,
    id: string | number | null
) {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(!!id);
    const [error, setError] = useState<StrapiError | null>(null);

    useEffect(() => {
        if (!id) {
            setData(null);
            setLoading(false);
            return;
        }

        const fetchData = async () => {
            try {
                setLoading(true);
                const result = await fetchItem<T>(collectionName, id);
                setData(result);
                setError(null);
            } catch (err) {
                setError(err as StrapiError);
                setData(null);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [collectionName, id]);

    return { data, loading, error };
}

/**
 * Hook for async server-side data fetching
 */
export async function fetchServerData<T>(
    collectionName: string,
    params?: Record<string, any>
): Promise<T[]> {
    try {
        return await fetchCollection<T>(collectionName, params);
    } catch (error) {
        console.error(`Error fetching ${collectionName}:`, error);
        return [];
    }
}

export default {
    useCollection,
    useItem,
    fetchServerData,
};
