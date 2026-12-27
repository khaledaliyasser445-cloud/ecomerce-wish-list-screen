import {apiClient} from "@/core/ApiClient.ts";
import {AuthResponse} from "@/features/auth/models/AuthResponse.ts";
import {tokenStorage} from "@/core/TokenStorage.ts";

export interface SignUpRequest {
    name: string;
    email: string;
    password: string;
    rePassword: string;
    phone: string;
}

export async function login(email: string, password: string): Promise<void> {
    let response = await apiClient.post<AuthResponse>("v1/auth/signin", {email, password})
    if (response.data.token) {
       await tokenStorage.save(response.data.token);
    }
    return;
}

export async function signup(payload: SignUpRequest): Promise<void> {
    const response = await apiClient.post<AuthResponse>("v1/auth/signup", payload);
    if (response.data.token) {
        await tokenStorage.save(response.data.token);
    }
}