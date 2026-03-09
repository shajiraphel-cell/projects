import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root' // Automatically makes the service a singleton available everywhere
})
export class ApiService {
  // Use 'inject' for modern standalone style or standard constructor injection
  private http = inject(HttpClient); 
  private baseUrl =  environment.APIEndpoint+'api/register';

  // Method to save your registration form data
  registerUser(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}`, data);
  }
}