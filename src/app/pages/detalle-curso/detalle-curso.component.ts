import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import {
  IonButton,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar
} from '@ionic/angular';

import { CatalogoCursos } from '../../core/services/catalogo-cursos';

@Component({
  selector: 'app-detalle-curso',
  standalone: true,
  imports: [
    RouterLink,
    IonButton,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar
  ],
  templateUrl: './detalle-curso.component.html',
  styleUrl: './detalle-curso.component.scss'
})
export class DetalleCursoComponent {
  private readonly ruta = inject(ActivatedRoute);
  private readonly catalogo = inject(CatalogoCursos);

  readonly curso = this.catalogo.obtenerPorId(
    Number(this.ruta.snapshot.paramMap.get('id'))
  );
}