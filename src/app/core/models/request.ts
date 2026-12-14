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
