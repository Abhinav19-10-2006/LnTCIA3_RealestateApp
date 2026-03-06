import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { combineLatest, map } from 'rxjs';

import { PropertyService, Property } from '../../services/property.service';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../services/auth.service';
import { DeleteConfirmDialogComponent } from '../delete-confirm-dialog/delete-confirm-dialog.component';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatTooltipModule,
    MatSnackBarModule,
    MatTabsModule,
    MatDialogModule
  ],
  templateUrl: './user-dashboard.html',
  styleUrl: './user-dashboard.css',
})
export class UserDashboardComponent implements OnInit {
  properties: Property[] = [];
  favoriteProperties: Property[] = [];
  user: any = null;

  // Stats
  totalProperties = 0;
  portfolioValue = 0;
  featuredCount = 0;

  private propertyService = inject(PropertyService);
  private userService = inject(UserService);
  private authService = inject(AuthService);
  private snackBar = inject(MatSnackBar);
  private dialog = inject(MatDialog);

  displayedColumns: string[] = ['title', 'price', 'location', 'type', 'status', 'actions'];

  ngOnInit() {
    this.authService.user$.subscribe(user => this.user = user);
    this.loadUserProperties();
  }

  loadUserProperties() {
    this.propertyService.getAllProperties().subscribe({
      next: (data) => {
        this.properties = data;
        this.calculateStats();
        this.updateFavorites();
      },
      error: (err) => console.error('Error loading dashboard properties', err)
    });
    // Keep favorites reactive to localStorage changes
    this.userService.favorites$.subscribe(() => this.updateFavorites());
  }

  updateFavorites() {
    const favIds = this.userService.getFavoriteIds();
    this.favoriteProperties = this.properties.filter(p => favIds.includes(p.id!));
  }

  calculateStats() {
    this.totalProperties = this.properties.length;
    this.portfolioValue = this.properties.reduce((sum, p) => sum + (p.price || 0), 0);
    this.featuredCount = this.properties.filter(p => p.isFeatured).length;
  }

  removeFavorite(propertyId: string) {
    this.userService.removeFavorite(propertyId);
    this.snackBar.open('Removed from favorites', 'Close', { duration: 2000 });
  }

  updatePropertyStatus(property: Property, newStatus: 'Available' | 'Sold' | 'Reserved') {
    const updatedProperty = { ...property, status: newStatus };
    this.propertyService.updateProperty(property.id!, updatedProperty).subscribe({
      next: () => {
        this.snackBar.open(`Status updated to ${newStatus}`, 'Close', { duration: 3000 });
        this.loadUserProperties();
      },
      error: () => this.snackBar.open('Error updating status', 'Close', { duration: 3000 })
    });
  }

  openDeleteDialog(property: Property) {
    const dialogRef = this.dialog.open(DeleteConfirmDialogComponent, {
      data: {
        title: 'Delete Property?',
        message: `Are you sure you want to permanently delete "${property.title}"?`
      },
      width: '400px'
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.propertyService.deleteProperty(property.id!).subscribe({
          next: () => {
            this.snackBar.open('Property deleted successfully', 'Close', { duration: 3000 });
            this.loadUserProperties();
          },
          error: () => this.snackBar.open('Error deleting property', 'Close', { duration: 3000 })
        });
      }
    });
  }
}
