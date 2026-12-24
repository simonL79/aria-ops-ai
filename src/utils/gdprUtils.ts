
export interface DataRequestSubmission {
  requestType: 'access' | 'delete' | 'rectify' | 'restrict';
  fullName: string;
  email: string;
  identifiers?: string;
  details?: string;
}

export interface DataRequestResponse {
  success: boolean;
  message: string;
  referenceId?: string;
  estimatedCompletionDays?: number;
}

/**
 * Validates that a data request submission contains all required fields
 */
export const validateDataRequest = (request: DataRequestSubmission): { 
  valid: boolean, 
  errors: string[] 
} => {
  const errors: string[] = [];
  
  if (!request.fullName) errors.push('Full name is required');
  if (!request.email) errors.push('Email address is required');
  if (!request.email.includes('@')) errors.push('Email address is invalid');
  
  return {
    valid: errors.length === 0,
    errors
  };
};

/**
 * Creates a properly formatted data export in JSON format
 */
export const createGDPRDataExport = (userId: string, userData: any): string => {
  const exportData = {
    metadata: {
      exportDate: new Date().toISOString(),
      dataSubject: userId,
      exportFormat: 'JSON',
      dataController: 'A.R.I.A™ Operations',
      contactEmail: 'simon@ariaops.co.uk'
    },
    userProfile: userData.profile || {},
    userContent: userData.content || [],
    scanHistory: userData.scans || [],
    reportHistory: userData.reports || []
  };
  
  return JSON.stringify(exportData, null, 2);
};
