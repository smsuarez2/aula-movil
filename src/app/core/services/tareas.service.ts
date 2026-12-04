import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

import { Tarea } from '../models/tarea';

const CLAVE = 'tareas';

@Injectable({ providedIn: 'root' })
export class TareasService {

  // Lee las tareas guardadas. Si no hay nada, devuelve una lista vacía.
  async obtenerTareas(): Promise<Tarea[]> {
    const { value } = await Preferences.get({ key: CLAVE });
    return value ? (JSON.parse(value) as Tarea[]) : [];
  }

  // Guarda la lista completa de tareas.
  async guardarTareas(tareas: Tarea[]): Promise<void> {
    await Preferences.set({ key: CLAVE, value: JSON.stringify(tareas) });
  }

  // Borra todo lo guardado bajo esa clave.
  async borrarTodo(): Promise<void> {
    await Preferences.remove({ key: CLAVE });
  }
}