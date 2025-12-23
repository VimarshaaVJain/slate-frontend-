import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MATERIAL } from '../shared/material';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { NotesComponent} from '../notes/notes.component'

@Component({
  selector: 'app-canvas',
  imports: [MATERIAL],
  templateUrl: './canvas.component.html',
  styleUrl: './canvas.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,

})
export class CanvasComponent {
    readonly dialog = inject(MatDialog);
openDialog(): void {
    const dialogRef = this.dialog.open(NotesComponent,{
width: '600px',
height: '400px'
    }
      
      // data: {name: this.name(), animal: this.animal()},
    );
  }

}
