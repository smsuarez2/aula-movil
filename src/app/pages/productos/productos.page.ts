import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonCol,
  IonContent,
  IonGrid,
  IonRow,
  IonSpinner
} from '@ionic/angular';

import { HeaderComponent } from '../../core/components/header/header.component';
import { Producto } from '../../core/models/producto';
import { ProductosService } from '../../core/services/productos.service';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [
    CurrencyPipe,
    RouterLink,
    HeaderComponent,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonCol,
    IonContent,
    IonGrid,
    IonRow,
    IonSpinner
  ],
  templateUrl: './productos.page.html',
  styleUrl: './productos.page.scss'
})
export class ProductosPage implements OnInit {
  private readonly servicio = inject(ProductosService);

  productos = signal<Producto[]>([]);
  cargando = signal(true);
  error = signal(false);

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set(false);

    this.servicio.obtenerProductos().subscribe({
      next: (datos) => {
        this.productos.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set(true);
        this.cargando.set(false);
      }
    });
  }
}