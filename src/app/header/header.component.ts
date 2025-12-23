import { Component, ViewEncapsulation } from '@angular/core';
import { MATERIAL } from '../shared/material';


@Component({
  selector: 'app-header',
  imports: [MATERIAL],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
//  encapsulation: ViewEncapsulation.None
})
export class HeaderComponent {

}
