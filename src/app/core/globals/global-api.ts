import { environment } from "../../environments/environment";

const API_URL = environment.apiUrl;

const Auth_url = `${API_URL}/auth`;


export const Login_url ={
    login:`${Auth_url}/login`
}