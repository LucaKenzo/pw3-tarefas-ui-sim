import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TaskServiceService {
  private apiUrl = 'http://localhost:4200/tarefas'
  private http = inject(HttpClient);

  findAll(): Observable<Task></Task>

  constructor() { }
}
