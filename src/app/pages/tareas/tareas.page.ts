import { Component, OnInit, computed, inject, signal } from '@angular/core';

import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonCheckbox,
  IonContent,
  IonIcon,
  IonInput,
  IonItem,
  IonList,
  IonProgressBar,
  IonSpinner
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import { addOutline, trashOutline } from 'ionicons/icons';

import { HeaderComponent } from '../../core/components/header/header.component';
import { Tarea } from '../../core/models/tarea';
import { TareasService } from '../../core/services/tareas.service';

@Component({
  selector: 'app-tareas',
  standalone: true,
  imports: [
    HeaderComponent,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonCheckbox,
    IonContent,
    IonIcon,
    IonInput,
    IonItem,
    IonList,
    IonProgressBar,
    IonSpinner
  ],
  templateUrl: './tareas.page.html',
  styleUrl: './tareas.page.scss'
})
export class TareasPage implements OnInit {
  private readonly servicio = inject(TareasService);

  tareas = signal<Tarea[]>([]);
  cargando = signal(true);
  error = signal(false);
  nuevoTexto = signal('');

  // Valores calculados a partir de la lista
  completadas = computed(() => this.tareas().filter(t => t.completada).length);
  progreso = computed(() =>
    this.tareas().length > 0 ? this.completadas() / this.tareas().length : 0
  );

  constructor() {
    addIcons({ addOutline, trashOutline });
  }

  // Al abrir la pantalla, lee las tareas guardadas con Preferences
  async ngOnInit(): Promise<void> {
    try {
      this.tareas.set(await this.servicio.obtenerTareas());
    } catch {
      this.error.set(true);
    } finally {
      this.cargando.set(false);
    }
  }

  escribir(evento: Event): void {
    this.nuevoTexto.set((evento as CustomEvent).detail?.value ?? '');
  }

  async agregar(): Promise<void> {
    const texto = this.nuevoTexto().trim();
    if (!texto) {
      return;
    }
    const nueva: Tarea = { id: Date.now(), texto, completada: false };
    this.nuevoTexto.set('');
    await this.actualizar([...this.tareas(), nueva]);
  }

  async marcar(tarea: Tarea, evento: Event): Promise<void> {
    const marcada = !!(evento as CustomEvent).detail?.checked;
    await this.actualizar(
      this.tareas().map(t => (t.id === tarea.id ? { ...t, completada: marcada } : t))
    );
  }

  async eliminar(tarea: Tarea): Promise<void> {
    await this.actualizar(this.tareas().filter(t => t.id !== tarea.id));
  }

  async limpiarCompletadas(): Promise<void> {
    await this.actualizar(this.tareas().filter(t => !t.completada));
  }

  // Actualiza la pantalla y guarda la lista en el dispositivo
  private async actualizar(lista: Tarea[]): Promise<void> {
    this.tareas.set(lista);
    this.error.set(false);
    try {
      await this.servicio.guardarTareas(lista);
    } catch {
      this.error.set(true);
    }
  }
}