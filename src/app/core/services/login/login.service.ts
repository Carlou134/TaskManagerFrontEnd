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
    localStorage.setItem('token', response.Token);
  }

  getToken(): string | null{
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean{
    return !!this.getToken();
  }
}
