import { Component, OnInit, inject, signal } from '@angular/core';

import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonSpinner,
  IonTitle,
  IonToolbar
} from '@ionic/angular';

import { Publicacion } from '../core/models/publicacion';
import { PublicacionesService } from '../core/services/publicaciones.service';

@Component({
  selector: 'app-publicaciones',
  standalone: true,
  imports: [
    IonBackButton,
    IonButton,
    IonButtons,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonContent,
    IonHeader,
    IonSpinner,
    IonTitle,
    IonToolbar
  ],
  templateUrl: './publicaciones.page.html',
  styleUrl: './publicaciones.page.scss'
})
export class PublicacionesPage implements OnInit {
  private readonly servicio = inject(PublicacionesService);

  publicaciones = signal<Publicacion[]>([]);
  cargando = signal(true);
  error = signal(false);

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set(false);

    this.servicio.obtenerPublicaciones().subscribe({
      next: (datos) => {
        this.publicaciones.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set(true);
        this.cargando.set(false);
      }
    });
  }
}