export interface Document {
    id: string;
    filename: string;
    originalName: string;
    mimeType: string;
    size: number;
    uploadedAt: string;
    status: 'uploading' | 'processing' | 'completed' | 'failed';
    extractedData?: any;
    noteId?: string;
}

export interface UploadDocumentInput {
    file: File;
    extractionSettings?: ExtractionSettings;
}

export interface ExtractionSettings {
    extractBankDetails: boolean;
    extractAccountDetails: boolean;
    extractFraudDetails: boolean;
    extractDateInformation: boolean;
    customFields?: string[];
}

export interface ExtractionResult {
    documentId: string;
    extractedData: any;
    confidence: number;
    processingTime: number;
}

export interface DocumentUploadProgress {
    documentId: string;
    progress: number;
    stage: 'uploading' | 'processing' | 'extracting' | 'completed';
    error?: string;
}
