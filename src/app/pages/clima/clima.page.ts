import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';

import { HttpErrorResponse } from '@angular/common/http';

import { Subscription, TimeoutError, finalize, timeout } from 'rxjs';

import { addIcons } from 'ionicons';

import {
  alertCircleOutline,
  checkmarkCircleOutline,
  cloudOutline,
  cloudyOutline,
  locationOutline,
  partlySunnyOutline,
  rainyOutline,
  refreshOutline,
  snowOutline,
  sunnyOutline,
  thermometerOutline,
  thunderstormOutline,
  timeOutline,
  waterOutline,
} from 'ionicons/icons';

import {
  IonBadge,
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonCol,
  IonContent,
  IonGrid,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonNote,
  IonRow,
  IonSpinner,
} from '@ionic/angular';

import { IonCardSubtitle } from '@ionic/angular';
import { HeaderComponent } from '../../core/components/header/header.component';
import { ClimaRespuesta } from '../../core/models/clima-respuesta';
import { ClimaService } from '../../core/services/clima.service';

// Estructura de una ciudad disponible.
interface CiudadClima {
  id: number;
  nombre: string;
  provincia: string;
  latitud: number;
  longitud: number;
}

@Component({
  selector: 'app-clima',
  standalone: true,
  imports: [
    IonBadge,
    IonButton,
    IonCard,
    IonCardContent,
    IonCol,
    IonContent,
    IonGrid,
    IonIcon,
    IonItem,
    IonLabel,
    IonList,
    IonListHeader,
    IonNote,
    IonRow,
    IonSpinner,
    HeaderComponent,
  ],
  templateUrl: './clima.page.html',
  styleUrls: ['./clima.page.scss'],
})
export class ClimaPage implements OnInit, OnDestroy {
  // Inyección del servicio meteorológico.
  private readonly climaService = inject(ClimaService);

  // Catálogo de ciudades y sus coordenadas.
  readonly ciudades: CiudadClima[] = [
    {
      id: 1,
      nombre: 'Quito',
      provincia: 'Pichincha',
      latitud: -0.1807,
      longitud: -78.4678,
    },
    {
      id: 2,
      nombre: 'Cuenca',
      provincia: 'Azuay',
      latitud: -2.9001,
      longitud: -79.0059,
    },
    {
      id: 3,
      nombre: 'Guayaquil',
      provincia: 'Guayas',
      latitud: -2.17,
      longitud: -79.9224,
    },
    {
      id: 4,
      nombre: 'Manta',
      provincia: 'Manabí',
      latitud: -0.9677,
      longitud: -80.7089,
    },
  ];

  // Estado de la ciudad seleccionada.
  readonly ciudadSeleccionada = signal<CiudadClima>(this.ciudades[0]);

  // Estados de la pantalla.
  readonly clima = signal<ClimaRespuesta | null>(null);
  readonly cargando = signal(false);
  readonly mensajeError = signal<string | null>(null);

  // Referencia a la solicitud HTTP actual.
  private solicitudActual: Subscription | null = null;

  constructor() {
    // Registro de los iconos utilizados por Ionic.
    addIcons({
      alertCircleOutline,
      checkmarkCircleOutline,
      cloudOutline,
      cloudyOutline,
      locationOutline,
      partlySunnyOutline,
      rainyOutline,
      refreshOutline,
      snowOutline,
      sunnyOutline,
      thunderstormOutline,
      timeOutline,
      waterOutline,
      thermometerOutline,
    });
  }

  ngOnInit(): void {
    // Consultamos la ciudad inicial.
    this.consultarClima();
  }

  ngOnDestroy(): void {
    // Evitamos mantener una petición cuando salimos de la pantalla.
    this.solicitudActual?.unsubscribe();
  }

  // Selecciona una ciudad y actualiza su información.
  seleccionarCiudad(ciudad: CiudadClima): void {
    // Evitamos consultar nuevamente la misma ciudad.
    if (this.ciudadSeleccionada().id === ciudad.id) {
      return;
    }

    this.ciudadSeleccionada.set(ciudad);

    this.consultarClima();
  }

  // Consulta el clima de la ciudad seleccionada.
  consultarClima(): void {
    // Cancelamos una solicitud anterior si todavía está pendiente.
    this.solicitudActual?.unsubscribe();

    this.cargando.set(true);
    this.mensajeError.set(null);
    this.clima.set(null);

    const ciudad = this.ciudadSeleccionada();

    console.log(`Consultando clima de ${ciudad.nombre}`);

    this.solicitudActual = this.climaService
      .obtenerClima(ciudad.latitud, ciudad.longitud)
      .pipe(
        // Evitamos que la pantalla espere indefinidamente.
        timeout({ first: 15000 }),

        // Finaliza el estado de carga en éxito, error o cancelación.
        finalize(() => {
          this.cargando.set(false);
          this.solicitudActual = null;
        }),
      )
      .subscribe({
        next: (respuesta) => {
          console.log('Respuesta de Open-Meteo:', respuesta);

          this.clima.set(respuesta);
        },

        error: (error: unknown) => {
          console.error('Error al consultar el clima:', error);

          this.mensajeError.set(this.obtenerMensajeError(error));
        },
      });
  }

  // Convierte los errores técnicos en mensajes comprensibles.
  private obtenerMensajeError(error: unknown): string {
    if (error instanceof TimeoutError) {
      return 'La consulta tardó demasiado. Intenta nuevamente.';
    }

    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        return 'No se pudo conectar con el servicio. Comprueba tu conexión.';
      }

      if (error.status === 429) {
        return 'Se alcanzó el límite de consultas. Intenta más tarde.';
      }

      return `El servicio respondió con un error (${error.status}).`;
    }

    return 'Ocurrió un error inesperado al consultar el clima.';
  }

  // Devuelve la descripción de las condiciones meteorológicas.
  descripcionClima(codigo: number): string {
    switch (codigo) {
      case 0:
        return 'Despejado';

      case 1:
        return 'Mayormente despejado';

      case 2:
        return 'Parcialmente nublado';

      case 3:
        return 'Nublado';

      case 45:
      case 48:
        return 'Niebla';

      case 51:
      case 53:
      case 55:
        return 'Llovizna';

      case 56:
      case 57:
        return 'Llovizna engelante';

      case 61:
      case 63:
      case 65:
        return 'Lluvia';

      case 66:
      case 67:
        return 'Lluvia engelante';

      case 71:
      case 73:
      case 75:
        return 'Nevada';

      case 77:
        return 'Granos de nieve';

      case 80:
      case 81:
      case 82:
        return 'Chubascos';

      case 85:
      case 86:
        return 'Chubascos de nieve';

      case 95:
        return 'Tormenta eléctrica';

      case 96:
      case 99:
        return 'Tormenta con granizo';

      default:
        return 'Condición meteorológica variable';
    }
  }

  // Devuelve un icono según el código meteorológico.
  iconoClima(codigo: number): string {
    switch (codigo) {
      case 0:
        return 'sunny-outline';

      case 1:
      case 2:
        return 'partly-sunny-outline';

      case 3:
        return 'cloudy-outline';

      case 45:
      case 48:
        return 'cloud-outline';

      case 51:
      case 53:
      case 55:
      case 56:
      case 57:
      case 61:
      case 63:
      case 65:
      case 66:
      case 67:
      case 80:
      case 81:
      case 82:
        return 'rainy-outline';

      case 71:
      case 73:
      case 75:
      case 77:
      case 85:
      case 86:
        return 'snow-outline';

      case 95:
      case 96:
      case 99:
        return 'thunderstorm-outline';

      default:
        return 'cloud-outline';
    }
  }
}
