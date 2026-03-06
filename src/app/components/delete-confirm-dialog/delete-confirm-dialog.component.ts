import { Component, Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

export interface DeleteDialogData {
    title: string;
    message: string;
}

@Component({
    selector: 'app-delete-confirm-dialog',
    standalone: true,
    imports: [MatDialogModule, MatButtonModule, MatIconModule],
    template: `
    <div class="dialog-container">
      <div class="dialog-icon-wrap">
        <mat-icon class="warn-icon">warning_amber</mat-icon>
      </div>
      <h2 mat-dialog-title>{{ data.title }}</h2>
      <mat-dialog-content>
        <p>{{ data.message }}</p>
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-stroked-button [mat-dialog-close]="false">Cancel</button>
        <button mat-raised-button color="warn" [mat-dialog-close]="true" class="confirm-btn">
          <mat-icon>delete</mat-icon> Delete
        </button>
      </mat-dialog-actions>
    </div>
  `,
    styles: [`
    .dialog-container {
      padding: 16px 8px 0;
      text-align: center;
      min-width: 320px;
    }
    .dialog-icon-wrap {
      display: flex;
      justify-content: center;
      margin-bottom: 8px;
    }
    .warn-icon {
      font-size: 52px;
      width: 52px;
      height: 52px;
      color: #f44336;
    }
    h2[mat-dialog-title] {
      text-align: center;
      font-size: 1.3rem;
      margin-bottom: 4px;
    }
    mat-dialog-content p {
      color: #555;
      font-size: 0.95rem;
      text-align: center;
    }
    mat-dialog-actions {
      padding: 16px 0 8px;
      gap: 8px;
    }
    .confirm-btn {
      display: flex;
      align-items: center;
      gap: 4px;
    }
  `]
})
export class DeleteConfirmDialogComponent {
    constructor(
        public dialogRef: MatDialogRef<DeleteConfirmDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: DeleteDialogData
    ) { }
}
