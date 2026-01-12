import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { UserCreate } from '../../models/UserCreate';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly url = `${environment.apiUrl}`;

  constructor(private http:HttpClient) { }

  RegisterUser(request:UserCreate){
    return this.http.post(`${this.url}/user/register`, request);
  }
}
