import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { environment } from '../../environments/environment';

export interface User {
    id?: string;
    name: string;
    email: string;
    role?: string;
}

@Injectable({
    providedIn: 'root'
})
export class UserService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/users`;
    private favoritesKey = 'estatepro_favorites';

    private favoritesSubject = new BehaviorSubject<string[]>(this.loadFavoritesFromStorage());
    favorites$ = this.favoritesSubject.asObservable();

    getUsers(): Observable<User[]> {
        return this.http.get<User[]>(this.apiUrl);
    }

    getUserById(id: string): Observable<User> {
        return this.http.get<User>(`${this.apiUrl}/${id}`);
    }

    // --- Favorites Management (localStorage-based) ---

    getFavoriteIds(): string[] {
        return this.favoritesSubject.value;
    }

    isFavorite(propertyId: string): boolean {
        return this.favoritesSubject.value.includes(propertyId);
    }

    addFavorite(propertyId: string): void {
        const current = this.favoritesSubject.value;
        if (!current.includes(propertyId)) {
            const updated = [...current, propertyId];
            this.saveFavoritesToStorage(updated);
            this.favoritesSubject.next(updated);
        }
    }

    removeFavorite(propertyId: string): void {
        const updated = this.favoritesSubject.value.filter(id => id !== propertyId);
        this.saveFavoritesToStorage(updated);
        this.favoritesSubject.next(updated);
    }

    toggleFavorite(propertyId: string): void {
        if (this.isFavorite(propertyId)) {
            this.removeFavorite(propertyId);
        } else {
            this.addFavorite(propertyId);
        }
    }

    private loadFavoritesFromStorage(): string[] {
        try {
            const stored = localStorage.getItem(this.favoritesKey);
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    }

    private saveFavoritesToStorage(ids: string[]): void {
        localStorage.setItem(this.favoritesKey, JSON.stringify(ids));
    }
}
