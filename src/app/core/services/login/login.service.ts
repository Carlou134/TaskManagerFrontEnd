import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { LoginRequest } from '../../models/LoginRequest';
import { Observable } from 'rxjs';
import { AuthResponse } from '../../models/AuthResponse';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private readonly url = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  login(request: LoginRequest):Observable<AuthResponse>{
    return this.http.post<AuthResponse>(`${this.url}/auth/login`, request);
  }

  logout(): void{
    localStorage.removeItem('token');
  }

  saveSession(response: AuthResponse){
    localStorage.setItem('token', response.token);
  }

  getToken(): string | null{
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean{
    const token = this.getToken();
    if (!token) return false;

    if (this.isTokenExpired(token)) {
      this.logout();
      return false;
    }
    return true;
  }

  // Client-side check only: it reads `exp` but cannot verify the signature.
  // The backend remains the source of truth (401 is handled in authInterceptor).
  private isTokenExpired(token: string): boolean {
    try {
      const payload = token.split('.')[1];
      const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
      const { exp } = JSON.parse(atob(base64)) as { exp?: number };
      return typeof exp === 'number' && exp * 1000 <= Date.now();
    } catch {
      return true;
    }
  }
}
