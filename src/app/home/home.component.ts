import { Component } from '@angular/core';
import { MATERIAL } from '../shared/material';
import { HeaderComponent } from '../header/header.component';
import { CanvasComponent } from '../canvas/canvas.component';


@Component({
  selector: 'app-home',
  imports: [MATERIAL,HeaderComponent,CanvasComponent ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
