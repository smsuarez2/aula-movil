import { Component, input } from '@angular/core';

import {
  IonBackButton,
  IonButtons,
  IonHeader,
  IonTitle,
  IonToolbar
} from '@ionic/angular';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [IonBackButton, IonButtons, IonHeader, IonTitle, IonToolbar],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  tema = input<string>('');
}