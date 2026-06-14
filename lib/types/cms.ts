/**
 * Strapi CMS TypeScript Types
 * Mirrors the actual content-type schemas in backend/src/api (Strapi v5 — flat response shape)
 */

// ============================================================================
// BASE STRAPI TYPES
// ============================================================================

export interface StrapiMedia {
    id: number;
    documentId?: string;
    url: string;
    name: string;
    alternativeText?: string;
    caption?: string;
    width?: number;
    height?: number;
    mime?: string;
    size?: number;
}

export interface StrapiSeo {
    id?: number;
    metaTitle?: string;
    metaDescription?: string;
    shareImage?: StrapiMedia;
}

export interface StrapiEntity {
    id: number;
    documentId?: string;
    createdAt: string;
    updatedAt: string;
    publishedAt?: string;
}

// ============================================================================
// SINGLE TYPES
// ============================================================================

export interface Global extends StrapiEntity {
    siteName: string;
    siteDescription: string;
    favicon?: StrapiMedia;
    defaultSeo?: StrapiSeo;
    stat1Value?: string;
    stat1Label?: string;
    stat2Value?: string;
    stat2Label?: string;
    stat3Value?: string;
    stat3Label?: string;
}

export interface About extends StrapiEntity {
    title: string;
    tagline?: string;
    description?: string;
    heroImage?: StrapiMedia;
}

// ============================================================================
// COLLECTION TYPES: PRODUCTS
// ============================================================================

export type ProductCategory = "Precision Parts" | "Custom Solutions" | "Industrial Equipment";

export interface ProductSpec {
    label: string;
    value: string;
}

export interface Product extends StrapiEntity {
    name: string;
    slug: string;
    description: string;
    shortDescription?: string;
    image?: StrapiMedia;
    category?: ProductCategory;
    series?: string;
    icon?: string;
    specs?: ProductSpec[];
    specifications?: string;
    features?: string[];
    materials?: string;
    lead_time?: string;
    published: boolean;
}

// ============================================================================
// COLLECTION TYPES: PORTFOLIOS (CASE STUDIES)
// ============================================================================

export type PortfolioCategory = "Aerospace" | "Automotive" | "Industrial";

export interface Portfolio extends StrapiEntity {
    title: string;
    slug: string;
    description: string;
    image?: StrapiMedia;
    gallery?: StrapiMedia[];
    category?: PortfolioCategory;
    client?: string;
    timeline?: string;
    challenge?: string;
    solution?: string;
    results?: string;
    featured: boolean;
}

// ============================================================================
// COLLECTION TYPES: TEAM
// ============================================================================

export type TeamDepartment = "Engineering" | "Production" | "Quality" | "Sales" | "Management";

export interface TeamMember extends StrapiEntity {
    name: string;
    position: string;
    image?: StrapiMedia;
    bio?: string;
    email?: string;
    department?: TeamDepartment;
}

// ============================================================================
// COLLECTION TYPES: CAPABILITIES PAGE
// ============================================================================

export interface MachinerySpec {
    label: string;
    value: string;
}

export type MachineryOrder = "first" | "second";

export interface Machinery extends StrapiEntity {
    order?: MachineryOrder;
    label: string;
    title: string;
    description: string;
    specs?: MachinerySpec[];
    features?: string[];
    image?: StrapiMedia;
    sortOrder?: number;
}

export type ToolRoomCardType = "image" | "card";

export interface ToolRoomCard extends StrapiEntity {
    title: string;
    description: string;
    type?: ToolRoomCardType;
    image?: StrapiMedia;
    certification?: string;
    precision?: string;
    sortOrder?: number;
}

// ============================================================================
// SINGLE TYPE: CAPABILITIES PAGE
// ============================================================================

export interface CapabilitiesPage extends StrapiEntity {
    heroTitle?: string;
    heroDescription?: string;
    heroCtaText?: string;
    heroImage?: StrapiMedia;
}

// ============================================================================
// SINGLE TYPE: CONTACT INFO
// ============================================================================

export interface ContactInfo extends StrapiEntity {
    tagline?: string;
    heading?: string;
    intro?: string;
    whatsappLabel?: string;
    whatsappNumber?: string;
    emailLabel?: string;
    email?: string;
    facilityName?: string;
    address?: string;
    mapImage?: StrapiMedia;
    mapLinkText?: string;
    mapLinkUrl?: string;
    hqBadge?: string;
    zoneBadge?: string;
    formHeading?: string;
    formDescription?: string;
    formEmailSubject?: string;
    fieldNameLabel?: string;
    fieldCompanyLabel?: string;
    fieldMaterialLabel?: string;
    materialOptions?: string;
    fieldQuantityLabel?: string;
    fieldRequirementsLabel?: string;
    formCtaText?: string;
}

// ============================================================================
// API RESPONSE TYPES
// ============================================================================

export interface StrapiApiResponse<T> {
    data: T;
    meta?: {
        pagination?: {
            start: number;
            limit: number;
            total: number;
        };
    };
}

export interface StrapiApiListResponse<T> {
    data: T[];
    meta?: {
        pagination?: {
            page: number;
            pageSize: number;
            pageCount: number;
            total: number;
        };
    };
}

export interface StrapiError {
    status: number;
    message: string;
    error?: any;
}
