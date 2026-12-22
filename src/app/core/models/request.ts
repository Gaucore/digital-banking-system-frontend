export interface LoginRequest {
  username: string;
  password: string;
}

export interface CustomerRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  address: string;
}

export interface CreateAccountRequest {
  customerCode: string;
  accountType: string;
}

export interface DepositRequest {
  accountNumber: string;
  amount: number;
  remarks: string;
}

export interface TransferRequest {
  fromAccountNumber: string;
  toAccountNumber: string;
  amount: number;
  remarks: string;
}

export interface EnableInternetBankingRequest {
  customerCode: string;
  username: string;
  password: string;
}

export interface LoanResponse {
  id: number;
  loanNumber: string;
  customerCode: string;
  customerName: string;
  loanType: string;
  loanAmount: number;
  interestRate: number;
  tenureMonths: number;
  emiAmount: number;
  approvedAmount: number;
  disbursedAmount: number;
  remainingAmount: number;
  status: string;
  remarks: string;
  approvedBy: string;
  approvedAt: string;
  disbursedAt: string;
  createdAt: string;
}

export interface ApproveLoanRequest {
  loanNumber: string;
  approvedAmount: number;
  interestRate: number;
  tenureMonths: number;
  remarks: string;
}

export interface DisburseLoanRequest {
  loanNumber: string;
  disbursedAmount: number;
  remarks: string;
}

export interface CloseLoanRequest {
  loanNumber: string;
  remarks: string;
}
