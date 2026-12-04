import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  IonButton,
  IonContent,
  IonHeader,
  IonIcon,
  IonTitle,
  IonToolbar
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  bagHandleOutline,
  bookOutline,
  chatbubblesOutline,
  checkboxOutline,
  leafOutline,
  partlySunnyOutline,
  personOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [
    RouterLink,
    IonButton,
    IonContent,
    IonHeader,
    IonIcon,
    IonTitle,
    IonToolbar
  ],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.scss'
})
export class InicioComponent {
  readonly opciones = [
    { texto: 'Explorar cursos', ruta: '/cursos', icono: 'book-outline', color: 'lavanda' },
    { texto: 'Mi perfil', ruta: '/perfil', icono: 'person-outline', color: 'rosa' },
    { texto: 'Clima', ruta: '/clima', icono: 'partly-sunny-outline', color: 'cielo' },
    { texto: 'Publicaciones', ruta: '/publicaciones', icono: 'chatbubbles-outline', color: 'menta' },
    { texto: 'Productos', ruta: '/productos', icono: 'bag-handle-outline', color: 'durazno' },
    { texto: 'EcoClasifica', ruta: '/ecoclasifica', icono: 'leaf-outline', color: 'limon' },
    { texto: 'Mis tareas', ruta: '/tareas', icono: 'checkbox-outline', color: 'lavanda' }
  ];

  constructor() {
    addIcons({
      bagHandleOutline,
      bookOutline,
      chatbubblesOutline,
      checkboxOutline,
      leafOutline,
      partlySunnyOutline,
      personOutline
    });
  }
}