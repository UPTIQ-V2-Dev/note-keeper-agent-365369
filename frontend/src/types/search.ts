export interface SearchQuery {
    query: string;
    filters?: SearchFilters;
    sort?: SearchSort;
    page?: number;
    limit?: number;
}

export interface SearchFilters {
    contentType?: ('text' | 'document' | 'extracted')[];
    tags?: string[];
    dateRange?: {
        start: string;
        end: string;
    };
    hasExtractedData?: boolean;
}

export interface SearchSort {
    field: 'relevance' | 'createdAt' | 'updatedAt' | 'title';
    direction: 'asc' | 'desc';
}

export interface SearchResult {
    id: string;
    title: string;
    content: string;
    snippet: string;
    highlights: SearchHighlight[];
    tags: string[];
    type: 'text' | 'document' | 'extracted';
    createdAt: string;
    score: number;
}

export interface SearchHighlight {
    field: string;
    fragments: string[];
}

export interface SearchResponse {
    results: SearchResult[];
    total: number;
    page: number;
    totalPages: number;
    suggestions?: string[];
    facets?: SearchFacets;
}

export interface SearchFacets {
    contentTypes: { value: string; count: number }[];
    tags: { value: string; count: number }[];
    dateRanges: { value: string; count: number }[];
}

export interface SearchSuggestion {
    text: string;
    type: 'query' | 'tag' | 'title';
}
