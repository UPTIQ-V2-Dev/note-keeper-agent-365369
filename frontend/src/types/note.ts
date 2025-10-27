export interface Note {
    id: string;
    title: string;
    content: string;
    tags: string[];
    extractedData?: ExtractedData;
    createdAt: string;
    updatedAt: string;
    documentId?: string;
    type: 'text' | 'document' | 'extracted';
}

export interface ExtractedData {
    bankDetails?: BankDetails;
    reportingDetails?: ReportingDetails;
    accountDetails?: AccountDetails;
    fraudIncident?: FraudIncident;
    [key: string]: any;
}

export interface BankDetails {
    bankName: string;
    branch: string;
    address: string;
}

export interface ReportingDetails {
    reportingDate: string;
    fraudClassification: string;
    dateOfDetection: string;
    dateOfOccurrence: string;
    referenceNumbers?: string[];
}

export interface AccountDetails {
    accountHolderName: string;
    accountNumber: string;
    accountType: string;
}

export interface FraudIncident {
    natureOfFraud: string;
    briefDescription: string;
    modusOperandi: string;
    involvementOfBankOfficials: string;
}

export interface CreateNoteInput {
    title: string;
    content: string;
    tags: string[];
    type: 'text' | 'document' | 'extracted';
    documentId?: string;
    extractedData?: ExtractedData;
}

export interface UpdateNoteInput {
    title?: string;
    content?: string;
    tags?: string[];
    extractedData?: ExtractedData;
}

export interface NoteStats {
    totalNotes: number;
    textNotes: number;
    documentNotes: number;
    extractedNotes: number;
    recentActivity: number;
}

export interface NotesFilter {
    search?: string;
    tags?: string[];
    type?: 'text' | 'document' | 'extracted' | 'all';
    dateRange?: {
        start: string;
        end: string;
    };
}

export interface NotesSortOption {
    field: 'createdAt' | 'updatedAt' | 'title' | 'type';
    direction: 'asc' | 'desc';
}
