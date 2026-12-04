import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar
} from '@ionic/angular';

import { CatalogoCursos } from '../../core/services/catalogo-cursos';

@Component({
  selector: 'app-cursos',
  standalone: true,
  imports: [
    RouterLink,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar
  ],
  templateUrl: './cursos.component.html',
  styleUrl: './cursos.component.scss'
})
export class CursosComponent {
  private readonly catalogo = inject(CatalogoCursos);

  readonly cursos = this.catalogo.obtenerTodos();
}