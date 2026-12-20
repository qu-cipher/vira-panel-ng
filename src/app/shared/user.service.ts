import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { LoginModel } from "./types/auth.model";
import { UserPlan, UserProfile, UserResponse } from "./types/user.model";
import { env } from "./env.dev";

@Injectable({
  providedIn: 'root'
})
export class UserService {
    private http = inject(HttpClient);
    private readonly storageKey = "access";

    login(creds: LoginModel) {
        return this.http.post<{ status: number, accessToken: string, refreshToken: string }>(`${env.api}/user/login`, creds);
    }

    saveToken(token: string) {
        this.saveToStorage(this.storageKey, token);
    }

    saveToStorage(key: string, value: string) {
        localStorage.setItem(key, value);
    }

    getToken(): string | null {
        return localStorage.getItem(this.storageKey);
    }

    deAuth() {
        localStorage.removeItem(this.storageKey);
    }

    getUserData(token: string) {
        return this.http.get<UserResponse>(`${env.api}/user/get`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
    }

    getUserRole(token: string) {
        return this.http.get<string>(`${env.api}/user/get/role`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
    }
    
    getUserPlan(token: string) {
        return this.http.get<UserPlan>(`${env.api}/user/get/plan`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
    }

    getUserProfile(token: string) {
        return this.http.get<UserProfile>(`${env.api}/user/get/profile`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
    }

    updateUserProfile(update: { fullname: string, email: string, post: string, nationalcode: number, phone: number }) {
        return this.http.post<{ message: string, status: number }>(`${env.api}/user/update/user-profile`, update, { headers: { 'Authorization': `Bearer ${this.getToken()}` } });
    }
}
