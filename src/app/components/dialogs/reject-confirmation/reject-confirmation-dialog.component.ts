import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-reject-confirmation-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule
  ],
  template: `
    <h2 mat-dialog-title>Confirmar Rechazo</h2>
    <mat-dialog-content>
      <p>¿Estás seguro/a de que deseas rechazar esta revisión?</p>
      <p class="warning-text">Esta acción no se puede deshacer.</p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="onCancel()">Cancelar</button>
      <button mat-raised-button color="warn" (click)="onConfirm()">
        Rechazar Revisión
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    :host {
      display: block;
      padding: 16px;
      max-width: 400px;
    }

    mat-dialog-content {
      margin: 16px 0;
    }

    .warning-text {
      color: #f44336;
      font-size: 0.875rem;
      margin-top: 8px;
    }

    mat-dialog-actions {
      margin-bottom: 0;
      gap: 8px;
    }
  `]
})
export class RejectConfirmationDialogComponent {
  private dialogRef = inject(MatDialogRef<RejectConfirmationDialogComponent>);

  onConfirm(): void {
    this.dialogRef.close(true);
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
