import { Component, inject, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatPaginatorModule, MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { PropertyService, Property } from '../../services/property.service';
import { UserService } from '../../services/user.service';

import { HighlightNewDirective } from '../../directives/highlight-new.directive';
import { FeaturedPropertyDirective } from '../../directives/featured-property.directive';
import { DeleteConfirmDialogComponent } from '../delete-confirm-dialog/delete-confirm-dialog.component';

@Component({
  selector: 'app-property-list',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatChipsModule,
    MatPaginatorModule,
    MatDialogModule,
    MatSnackBarModule,
    MatTooltipModule,
    FormsModule,
    RouterModule,
    HighlightNewDirective,
    FeaturedPropertyDirective
  ],
  templateUrl: './property-list.component.html',
  styleUrls: ['./property-list.component.css']
})
export class PropertyListComponent implements OnInit, AfterViewInit {
  private propertyService = inject(PropertyService);
  private userService = inject(UserService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  properties: Property[] = [];
  pagedProperties: Property[] = [];
  favoriteIds: string[] = [];

  // Filter states
  searchText = '';
  maxPrice: number | null = null;
  selectedType = 'All';

  // Pagination
  pageSize = 8;
  pageIndex = 0;

  ngOnInit() {
    this.loadProperties();
    this.userService.favorites$.subscribe(ids => {
      this.favoriteIds = ids;
    });
  }

  ngAfterViewInit() {
    // Paginator is ready after view init
  }

  loadProperties() {
    this.propertyService.getAllProperties().subscribe({
      next: (data) => {
        this.properties = data;
        this.updatePage();
      },
      error: (err) => console.error('Error loading properties', err)
    });
  }

  getFilteredProperties(): Property[] {
    let filtered = this.properties;
    if (this.searchText) {
      filtered = filtered.filter(p =>
        p.location.toLowerCase().includes(this.searchText.toLowerCase()) ||
        p.title.toLowerCase().includes(this.searchText.toLowerCase())
      );
    }
    if (this.selectedType !== 'All') {
      filtered = filtered.filter(p => p.propertyType === this.selectedType);
    }
    if (this.maxPrice) {
      filtered = filtered.filter(p => p.price <= this.maxPrice!);
    }
    return filtered;
  }

  updatePage() {
    const filtered = this.getFilteredProperties();
    const start = this.pageIndex * this.pageSize;
    this.pagedProperties = filtered.slice(start, start + this.pageSize);
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.updatePage();
  }

  onFilterChange() {
    this.pageIndex = 0;
    this.updatePage();
  }

  isFavorite(id: string): boolean {
    return this.favoriteIds.includes(id);
  }

  toggleFavorite(id: string, event: Event) {
    event.stopPropagation();
    this.userService.toggleFavorite(id);
    const msg = this.isFavorite(id) ? 'Removed from favorites' : 'Added to favorites';
    this.snackBar.open(msg, 'Close', { duration: 2000 });
  }

  openDeleteDialog(property: Property) {
    const dialogRef = this.dialog.open(DeleteConfirmDialogComponent, {
      data: {
        title: 'Delete Property?',
        message: `Are you sure you want to permanently delete "${property.title}"? This action cannot be undone.`
      },
      width: '400px'
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.propertyService.deleteProperty(property.id!).subscribe({
          next: () => {
            this.properties = this.properties.filter(p => p.id !== property.id);
            this.updatePage();
            this.snackBar.open('Property deleted successfully.', 'Close', { duration: 3000 });
          },
          error: () => this.snackBar.open('Error deleting property.', 'Close', { duration: 3000 })
        });
      }
    });
  }

  clearFilters() {
    this.searchText = '';
    this.maxPrice = null;
    this.selectedType = 'All';
    this.pageIndex = 0;
    this.updatePage();
  }
}