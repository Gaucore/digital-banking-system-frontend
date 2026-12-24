export type LoanStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'DISBURSED' | 'CLOSED';

// Must match the Java LoanType enum exactly
export const LOAN_TYPES = ['PERSONAL', 'HOME', 'CAR', 'EDUCATION'];

export interface LoanResponse {
  loanNumber: string;
  loanType: string;
  loanAmount: number;
  interestRate: number | null;
  tenureMonths: number;
  emiAmount: number | null;
  approvedAmount: number | null;
  remainingAmount: number | null;
  status: LoanStatus;
  remarks: string | null;
  createdAt: string;
}

export interface LoanRepaymentResponse {
  installmentNumber: number;
  amount: number;
  paymentDate: string;
}

export interface LoanClosureCertificateResponse {
  loanNumber: string;
  customerCode: string;
  customerName: string;
  approvedAmount: number;
  totalPaidAmount: number;
  closedAt: string;
  certificateMessage: string;
}
