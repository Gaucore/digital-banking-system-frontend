import { environment } from "../../environments/environment";

const API_URL = environment.apiUrl;

const Auth_url = `${API_URL}/auth`;
const Customer_url =`${API_URL}/customers`;


export const Login_url ={
    login:`${Auth_url}/login`
}

export const Cust_url= {
    addCustomer:`${Customer_url}`,
    ListCustomer:`${Customer_url}`,
}

