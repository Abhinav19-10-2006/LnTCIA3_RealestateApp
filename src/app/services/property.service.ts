import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Property {
    id?: string;
    title: string;
    price: number;
    location: string;
    propertyType: 'Residential' | 'Commercial';
    bedrooms: number;
    description: string;
    agentName: string;
    contactEmail: string;
    imageUrl: string;
    status?: 'Available' | 'Sold' | 'Reserved';
    isFeatured?: boolean;
    listingDate?: string;
    internalNotes?: string;
}

@Injectable({
    providedIn: 'root'
})
export class PropertyService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/properties`;

    getAllProperties(): Observable<Property[]> {
        return this.http.get<Property[]>(this.apiUrl);
    }

    getPropertyById(id: string): Observable<Property> {
        return this.http.get<Property>(`${this.apiUrl}/${id}`);
    }

    addProperty(property: Property): Observable<Property> {
        return this.http.post<Property>(this.apiUrl, property);
    }

    updateProperty(id: string, property: Property): Observable<Property> {
        return this.http.put<Property>(`${this.apiUrl}/${id}`, property);
    }

    deleteProperty(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
