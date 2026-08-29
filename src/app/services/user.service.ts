import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface UserPayload {
  name: string;
  email: string;
  mobile: string;
  age: number;
  city: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly apiUrl = 'http://localhost:8081/users';

  constructor(private http: HttpClient) {}

  submitUser(payload: UserPayload): Observable<any> {
    return this.http.post(this.apiUrl, payload);
  }
}
