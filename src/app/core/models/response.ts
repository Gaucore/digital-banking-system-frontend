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
  id: number
  accountNumber: string
  customerCode: string
  customerName: string
  accountType: string
  balance: number
  status: string
  createdAt: string
}
