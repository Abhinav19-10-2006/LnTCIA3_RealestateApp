import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Agent {
    id?: string;
    name: string;
    email: string;
    phone: string;
    specialization?: string;
    listings?: number;
}

@Injectable({
    providedIn: 'root'
})
export class AgentService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/agents`;

    getAgents(): Observable<Agent[]> {
        return this.http.get<Agent[]>(this.apiUrl);
    }

    getAgentById(id: string): Observable<Agent> {
        return this.http.get<Agent>(`${this.apiUrl}/${id}`);
    }

    addAgent(agent: Agent): Observable<Agent> {
        return this.http.post<Agent>(this.apiUrl, agent);
    }

    updateAgent(id: string, agent: Agent): Observable<Agent> {
        return this.http.put<Agent>(`${this.apiUrl}/${id}`, agent);
    }
}
