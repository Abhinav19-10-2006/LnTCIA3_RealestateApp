import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap, of } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private isLoggedInSubject = new BehaviorSubject<boolean>(!!localStorage.getItem('auth_token'));
  isLoggedIn$: Observable<boolean> = this.isLoggedInSubject.asObservable();

  private userSubject = new BehaviorSubject<any>(null);
  user$ = this.userSubject.asObservable();

  constructor() { }

  login(credentials: any): Observable<boolean> {
    // In a real app, this would be a POST to /login
    // For mock, we'll fetch users and check
    return this.http.get<any[]>(`${environment.apiUrl}/users`).pipe(
      map(users => {
        const user = users.find(u => u.email === credentials.email && u.password === credentials.password);
        if (user) {
          localStorage.setItem('auth_token', 'mock_token_' + user.id);
          this.isLoggedInSubject.next(true);
          this.userSubject.next(user);
          return true;
        }
        return false;
      })
    );
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    this.isLoggedInSubject.next(false);
    this.userSubject.next(null);
  }

  get isLoggedIn(): boolean {
    return this.isLoggedInSubject.value;
  }
}
