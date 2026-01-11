import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AdminUserService {

  private baseUrl = environment.apiBaseUrl + '/admin/users';

  constructor(private http: HttpClient) {}

  private getHeaders() {
    return {
      headers: new HttpHeaders({
        Authorization: 'Bearer ' + localStorage.getItem('token')
      })
    };
  }

  getUsers() {
    return this.http.get<any[]>(this.baseUrl, this.getHeaders());
  }

  updateUser(user: any) {
    return this.http.put(`${this.baseUrl}/${user.id}`, user, this.getHeaders());
  }

  deleteUser(id: number) {
    return this.http.delete(`${this.baseUrl}/${id}`, this.getHeaders());
  }
}
