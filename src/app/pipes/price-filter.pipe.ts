import { Pipe, PipeTransform } from '@angular/core';
import { Property } from '../services/property.service';

@Pipe({
  name: 'priceFilter',
  standalone: true
})
export class PriceFilterPipe implements PipeTransform {
  transform(properties: Property[] | null, maxPrice: number | null): Property[] {
    if (!properties) return [];
    if (!maxPrice) return properties;
    return properties.filter(p => p.price <= maxPrice);
  }
}
