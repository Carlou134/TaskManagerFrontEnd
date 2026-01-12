import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Task } from '../../models/Task';

@Injectable({
  providedIn: 'root'
})
export class ListService {
  private readonly url = `${environment.apiUrl}/tasks`;

  constructor(private http: HttpClient) { }

  listTasks(){
    return this.http.get<Task[]>(`${this.url}/list`);
  }
}
