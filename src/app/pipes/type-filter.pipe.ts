import { Pipe, PipeTransform } from '@angular/core';
import { Property } from '../services/property.service';

@Pipe({
  name: 'typeFilter',
  standalone: true
})
export class TypeFilterPipe implements PipeTransform {
  transform(properties: Property[] | null, type: string): Property[] {
    if (!properties || !type || type === 'All') return properties || [];
    return properties.filter(p => p.propertyType === type);
  }
}
