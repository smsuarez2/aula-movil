import { Injectable } from '@angular/core';
import { Curso } from '../models/curso';

@Injectable({
  providedIn: 'root'
})
export class CatalogoCursos {

  private readonly cursos: Curso[] = [
    {
      id: 1,
      titulo: 'Angular 20',
      descripcion: 'Componentes y navegación con Angular.',
      duracion: '20 horas',
      nivel: 'Inicial'
    },
    {
      id: 2,
      titulo: 'Ionic',
      descripcion: 'Interfaces móviles con Ionic.',
      duracion: '16 horas',
      nivel: 'Inicial'
    },
    {
      id: 3,
      titulo: 'TypeScript',
      descripcion: 'Tipos, interfaces y servicios.',
      duracion: '12 horas',
      nivel: 'Intermedio'
    }
  ];

  obtenerTodos(): Curso[] {
    return this.cursos;
  }

  obtenerPorId(id: number): Curso | undefined {
    return this.cursos.find(curso => curso.id === id);
  }
}