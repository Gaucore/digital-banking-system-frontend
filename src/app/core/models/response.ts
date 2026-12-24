export interface LoginResponse {
  token: string;
  username: string;
  role: string;
  tokenType: String;
}

export interface ICustomerResponse {
  id: number;
  customerCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  status: string;
  createdAt: string;
}

export interface IAccountResponse {
  id: number;
  accountNumber: string;
  customerCode: string;
  customerName: string;
  accountType: string;
  balance: number;
  status: string;
  createdAt: string;
}

export interface EmployeeResponse {
  id: number;
  employeeCode: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  designation: string;
  branch: string;
  joiningDate: string;
  salary: number;
  address: string;
  username: string;
  role: string;
  status: string;
}

export interface InternetBankingResponse {
  customerCode: string;
  username: string;
  role: string;
  message: string;
}

export interface PendingLoanResponse {
  loanId: number;
  loanNumber: string;
  customerCode: string;
  customerName: string;
  loanType: string;
  requestedAmount: number;
  interestRate: number;
  tenure: number;
  branch: string;
  appliedDate: string;
  status: string;
}

export interface LoanDashboardResponse {
  totalLoans: number;
  pendingLoans: number;
  approvedLoans: number;
  rejectedLoans: number;
  disbursedLoans: number;
  closedLoans: number;

  totalRequestedAmount: number;
  totalApprovedAmount: number;
  totalDisbursedAmount: number;
  outstandingAmount: number;

  pendingLoanApplications: PendingLoanResponse[];
  approvedLoanApplications: PendingLoanResponse[];
  rejectedLoanApplications: PendingLoanResponse[];
}

export interface Profile {
  customerCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  status: string;
  username: string;
}

export interface Account {
  accountNumber: string;
  accountType: string;
  balance: number;
  accountStatus: string;
}

export interface Transaction {
  transactionNumber: string;
  transactionType: string;
  fromAccountNumber: string | null;
  toAccountNumber: string | null;
  amount: number;
  previousBalance: number;
  currentBalance: number;
  remarks: string;
  transactionDate: string;
}

export interface Beneficiary {
  beneficiaryCode: string;
  nickname: string;
  accountNumber: string;
  accountHolderName: string;
  accountType: string;
  createdAt: string;
}

export interface NewBeneficiary {
  accountNumber: string;
  nickName: string;
}

export interface TransactionFilter {
  accountNumber: string;
  transactionType: string;
  fromDate: string;
  toDate: string;
}

export interface StatementRow {
  transactionNumber: string;
  transactionType: string;
  fromAccountNumber: string | null;
  toAccountNumber: string | null;
  amount: number;
  previousBalance: number;
  currentBalance: number;
  remarks: string | null;
  transactionDate: string;
}

export interface CustomerProfileResponse {
  customerCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  status: string;
  username: string;
}

