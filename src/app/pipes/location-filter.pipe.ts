import { Pipe, PipeTransform } from '@angular/core';
import { Property } from '../services/property.service';

@Pipe({
  name: 'locationFilter',
  standalone: true
})
export class LocationFilterPipe implements PipeTransform {
  transform(properties: Property[] | null, searchTerm: string): Property[] {
    if (!properties) return [];
    if (!searchTerm) return properties;
    return properties.filter(p =>
      p.location.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
}
