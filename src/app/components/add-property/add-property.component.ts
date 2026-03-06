import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { PropertyService, Property } from '../../services/property.service';

@Component({
  selector: 'app-add-property',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatSelectModule,
    MatButtonModule,
    MatCheckboxModule,
    MatSnackBarModule
  ],
  templateUrl: './add-property.html',
  styleUrl: './add-property.css',
})
export class AddPropertyComponent implements OnInit {
  propertyForm!: FormGroup;
  isEditMode = false;
  propertyId: string | null = null;
  previewError = false;

  private fb = inject(FormBuilder);
  private propertyService = inject(PropertyService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private snackBar = inject(MatSnackBar);

  ngOnInit() {
    this.initForm();
    this.propertyId = this.route.snapshot.paramMap.get('id');
    if (this.propertyId) {
      this.isEditMode = true;
      this.loadPropertyData(this.propertyId);
    }
  }

  private initForm() {
    this.propertyForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5)]],
      price: ['', [Validators.required, Validators.min(0)]],
      location: ['', [Validators.required]],
      propertyType: ['Residential', [Validators.required]],
      bedrooms: [0, [Validators.required, Validators.min(0), Validators.max(20)]],
      description: ['', [Validators.required, Validators.minLength(20)]],
      agentName: ['', [Validators.required]],
      contactEmail: ['', [Validators.required, Validators.email]],
      imageUrl: ['', [Validators.required]],
      status: ['Available', [Validators.required]],
      isFeatured: [false],
      internalNotes: ['']
    });
  }

  private loadPropertyData(id: string) {
    this.propertyService.getPropertyById(id).subscribe({
      next: (property) => {
        this.propertyForm.patchValue(property);
      },
      error: () => {
        this.snackBar.open('Error loading property data', 'Close', { duration: 3000 });
        this.router.navigate(['/properties']);
      }
    });
  }

  onSubmit() {
    if (this.propertyForm.invalid) return;

    const propertyData: Property = this.propertyForm.value;

    if (this.isEditMode && this.propertyId) {
      this.propertyService.updateProperty(this.propertyId, propertyData).subscribe({
        next: () => {
          this.snackBar.open('Property updated successfully', 'Close', { duration: 3000 });
          this.router.navigate(['/properties']);
        },
        error: () => this.showError()
      });
    } else {
      this.propertyService.addProperty(propertyData).subscribe({
        next: () => {
          this.snackBar.open('Property added successfully', 'Close', { duration: 3000 });
          this.router.navigate(['/properties']);
        },
        error: () => this.showError()
      });
    }
  }

  private showError() {
    this.snackBar.open('An error occurred. Please try again.', 'Close', { duration: 3000 });
  }

  get f() { return this.propertyForm.controls; }
}
