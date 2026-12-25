import { environment } from '../../environments/environment';

const API_URL = environment.apiUrl;

const Auth_url = `${API_URL}/auth`;
const Customer_url = `${API_URL}/customers`;
const Account_url = `${API_URL}/accounts`;
const Transaction_url = `${API_URL}/transactions`;
const Employee_url = `${API_URL}/employees`;
const Statement_url = `${API_URL}/customer/statements`;
const beneficiaries_url = `${API_URL}/customer/beneficiaries`;
const CustomerLoan_base = `${API_URL}/customer/loans`;

export const Login_url = {
  login: `${Auth_url}/login`,
};
export const Employees_url = {
  profile: `${Employee_url}/profile`,
  list: `${Employee_url}`,
  create: `${Employee_url}`,
};

export const Cust_url = {
  addCustomer: `${Customer_url}`,
  ListCustomer: `${Customer_url}`,
  enableInternetBanking: `${Customer_url}/enable-internet-banking`,
};

export const Account_url_api = {
  openAccount: `${Account_url}`,
  listAccount: `${Account_url}`,
};

export const Transaction_url_api = {
  deposit: `${Transaction_url}/deposit`,
  withdraw: `${Transaction_url}/withdraw`,
  transfer: `${API_URL}/transactions/transfer`,
};

export const Loan_url = {
  dashboard: `${API_URL}/employee/loans/dashboard`,
  pending: `${API_URL}/employee/loans/pending`,
  approve: `${API_URL}/employee/loans/approve`,
  disburse: `${API_URL}/employee/loans/disburse`,
  reject: `${API_URL}/employee/loans/reject`,
  close: `${API_URL}/employee/loans/close`,
  byStatus: (status: string) => `${API_URL}/employee/loans/status/${status}`,
};

export const CustomerPortal_url = {
  profile: `${Customer_url}/profile`,
  accounts: `${Customer_url}/accounts`,
  transactions: `${Customer_url}/transactions`,
  beneficiaries: `${beneficiaries_url}`,
};

export const Statement_url_api = {
  mini: (accountNumber: string) => `${Statement_url}/mini/${encodeURIComponent(accountNumber)}`,
  dateRange: `${Statement_url}/date-range`,
  monthly: `${Statement_url}/monthly`,
  pdf: `${Statement_url}/pdf`,
  excel: `${Statement_url}/excel`,
};

export const CustomerLoan_url = {
  list: CustomerLoan_base,
  apply: `${CustomerLoan_base}/apply`,
  payEmi: `${CustomerLoan_base}/pay-emi`,
  preClose: `${CustomerLoan_base}/pre-close`,
  repayments: (loanNumber: string) =>
    `${CustomerLoan_base}/${encodeURIComponent(loanNumber)}/repayments`,
  certificate: (loanNumber: string) =>
    `${CustomerLoan_base}/${encodeURIComponent(loanNumber)}/closure-certificate`,
};

export const Profile_url: Record<string, string> = {
  EMPLOYEE: Employees_url.profile,
  CUSTOMER: CustomerPortal_url.profile,
};
