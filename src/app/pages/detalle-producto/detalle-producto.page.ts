import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonSpinner,
  IonTitle,
  IonToolbar
} from '@ionic/angular';

import { Producto } from '../../core/models/producto';
import { ProductosService } from '../../core/services/productos.service';

@Component({
  selector: 'app-detalle-producto',
  standalone: true,
  imports: [
    CurrencyPipe,
    RouterLink,
    IonBackButton,
    IonButton,
    IonButtons,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonContent,
    IonHeader,
    IonSpinner,
    IonTitle,
    IonToolbar
  ],
  templateUrl: './detalle-producto.page.html',
  styleUrl: './detalle-producto.page.scss'
})
export class DetalleProductoPage implements OnInit {
  private readonly ruta = inject(ActivatedRoute);
  private readonly servicio = inject(ProductosService);

  producto = signal<Producto | null>(null);
  cargando = signal(true);
  error = signal(false);

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    // Lee el :id de la dirección (por ejemplo /productos/5)
    const id = Number(this.ruta.snapshot.paramMap.get('id'));

    this.cargando.set(true);
    this.error.set(false);

    this.servicio.obtenerProducto(id).subscribe({
      next: (dato) => {
        this.producto.set(dato);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set(true);
        this.cargando.set(false);
      }
    });
  }
}