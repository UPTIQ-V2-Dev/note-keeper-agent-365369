import { Note, NoteStats } from '../types/note';

export const mockNotes: Note[] = [
    {
        id: '1',
        title: 'Bank Fraud Report - Customer 8718',
        content: 'Fraud incident involving unusual transaction activity in ATM channel.',
        tags: ['fraud', 'banking', 'security'],
        type: 'extracted',
        createdAt: '2024-10-09T18:51:15.000Z',
        updatedAt: '2024-10-09T18:51:15.000Z',
        documentId: 'doc-1',
        extractedData: {
            bankDetails: {
                bankName: 'Bank 9',
                branch: 'Branch-13',
                address: '460 Station Rd, Chandigarh, - 37973'
            },
            reportingDetails: {
                reportingDate: '22/03/2025',
                fraudClassification: 'Payment Fraud',
                dateOfDetection: '22/03/2025',
                dateOfOccurrence: '16/03/2025',
                referenceNumbers: ['&9&', '&04&5&', '&7&2']
            },
            accountDetails: {
                accountHolderName: 'Customer 8718',
                accountNumber: 'ACCT-208832666',
                accountType: 'Savings'
            },
            fraudIncident: {
                natureOfFraud: 'Unusual Transaction Activity',
                briefDescription:
                    'A flagged payment transaction with unusual activity pattern detected through the ATM channel, involving an online transfer.',
                modusOperandi:
                    'The unusual transaction pattern indicated a deviation in normal user behavior, which raised a fraud alert.',
                involvementOfBankOfficials: 'None identified so far.'
            }
        }
    },
    {
        id: '2',
        title: 'Meeting Notes - Security Review',
        content:
            'Discussed new security protocols for fraud detection systems. Key points covered include enhanced monitoring algorithms and customer notification systems.',
        tags: ['meeting', 'security', 'protocols'],
        type: 'text',
        createdAt: '2024-10-08T14:30:00.000Z',
        updatedAt: '2024-10-08T15:45:00.000Z'
    },
    {
        id: '3',
        title: 'Financial Report Analysis',
        content:
            'Quarterly analysis of transaction patterns and anomaly detection results. Identified several areas for improvement in the current fraud detection system.',
        tags: ['analysis', 'financial', 'quarterly'],
        type: 'document',
        createdAt: '2024-10-07T09:15:00.000Z',
        updatedAt: '2024-10-07T16:20:00.000Z',
        documentId: 'doc-2'
    },
    {
        id: '4',
        title: 'Customer Complaint - Transaction Issue',
        content: 'Customer reported unauthorized transaction on their account. Investigation required.',
        tags: ['complaint', 'transaction', 'investigation'],
        type: 'text',
        createdAt: '2024-10-06T11:22:00.000Z',
        updatedAt: '2024-10-06T11:22:00.000Z'
    },
    {
        id: '5',
        title: 'System Update Documentation',
        content:
            'Documentation for the latest fraud detection system update including new machine learning models and API changes.',
        tags: ['documentation', 'system', 'ml', 'api'],
        type: 'document',
        createdAt: '2024-10-05T13:45:00.000Z',
        updatedAt: '2024-10-05T17:30:00.000Z',
        documentId: 'doc-3'
    }
];

export const mockNoteStats: NoteStats = {
    totalNotes: 5,
    textNotes: 2,
    documentNotes: 2,
    extractedNotes: 1,
    recentActivity: 3
};

export const mockRecentNotes = mockNotes.slice(0, 4);

export const mockTags = [
    'fraud',
    'banking',
    'security',
    'meeting',
    'protocols',
    'analysis',
    'financial',
    'quarterly',
    'complaint',
    'transaction',
    'investigation',
    'documentation',
    'system',
    'ml',
    'api'
];
