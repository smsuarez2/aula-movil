import { Component, HostBinding } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import {
  IonAvatar,
  IonBackButton,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonChip,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonProgressBar,
  IonRow,
  IonTitle,
  IonToolbar
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  bookOutline,
  callOutline,
  colorPaletteOutline,
  createOutline,
  imageOutline,
  locationOutline,
  mailOutline,
  ribbonOutline,
  saveOutline,
  schoolOutline,
  trashOutline
} from 'ionicons/icons';


interface Perfil {
  nombre: string;
  carrera: string;
  nivel: string;
  avance: number;
  email: string;
  telefono: string;
  institucion: string;
  ciudad: string;
  tema: string;
  foto: string;
  portada: string;
}

const CLAVE = 'perfil-aula-movil';
const FOTO_POR_DEFECTO = 'https://ionicframework.com/docs/img/demos/avatar.svg';

const PERFIL_INICIAL: Perfil = {
  nombre: 'Selena',
  carrera: 'Desarrollo de Software',
  nivel: 'Estudiante activa',
  avance: 0.6,
  email: 'estudiante@correo.com',
  telefono: '+593 99 999 9999',
  institucion: 'Instituto Superior',
  ciudad: 'Ecuador',
  tema: 'rosa',
  foto: '',
  portada: ''
};

const TEMAS = [
  { id: 'rosa',    nombre: 'Rosa',    base: '#d6336c', claro: '#ff7eb6', oscuro: '#a61e4d' },
  { id: 'morado',  nombre: 'Morado',  base: '#7048e8', claro: '#b197fc', oscuro: '#4c2fa8' },
  { id: 'azul',    nombre: 'Azul',    base: '#1c7ed6', claro: '#74c0fc', oscuro: '#1864ab' },
  { id: 'verde',   nombre: 'Verde',   base: '#2f9e44', claro: '#8ce99a', oscuro: '#216e32' },
  { id: 'naranja', nombre: 'Naranja', base: '#f76707', claro: '#ffa94d', oscuro: '#c2410c' },
  { id: 'rojo',    nombre: 'Rojo',    base: '#e03131', claro: '#ff8787', oscuro: '#a61e1e' }
];

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    IonAvatar,
    IonBackButton,
    IonButton,
    IonButtons,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonChip,
    IonCol,
    IonContent,
    IonGrid,
    IonHeader,
    IonIcon,
    IonInput,
    IonItem,
    IonLabel,
    IonList,
    IonProgressBar,
    IonRow,
    IonTitle,
    IonToolbar
  ],
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.scss'
})
export class PerfilComponent {
  editando = false;
  usuario: Perfil = this.cargar();

  readonly temas = TEMAS;

  readonly estadisticas = [
    { valor: 3, etiqueta: 'Cursos' },
    { valor: 48, etiqueta: 'Horas' },
    { valor: 60, etiqueta: '% Avance' }
  ];

  // Estas tres líneas pasan el color elegido al CSS (variables --tema)
  @HostBinding('style.--tema') get colorBase() { return this.tema.base; }
  @HostBinding('style.--tema-claro') get colorClaro() { return this.tema.claro; }
  @HostBinding('style.--tema-oscuro') get colorOscuro() { return this.tema.oscuro; }

  constructor() {
    addIcons({
      bookOutline,
      callOutline,
      colorPaletteOutline,
      createOutline,
      imageOutline,
      locationOutline,
      mailOutline,
      ribbonOutline,
      saveOutline,
      schoolOutline,
      trashOutline
    });
  }

  get tema() {
    return TEMAS.find(t => t.id === this.usuario.tema) ?? TEMAS[0];
  }

  get fotoMostrar(): string {
    return this.usuario.foto || FOTO_POR_DEFECTO;
  }

  get portadaCss(): string | null {
    return this.usuario.portada
      ? `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url("${this.usuario.portada}")`
      : null;
  }

  get datos() {
    return [
      { icono: 'mail-outline', titulo: 'Correo', valor: this.usuario.email },
      { icono: 'call-outline', titulo: 'Teléfono', valor: this.usuario.telefono },
      { icono: 'school-outline', titulo: 'Institución', valor: this.usuario.institucion },
      { icono: 'location-outline', titulo: 'Ciudad', valor: this.usuario.ciudad }
    ];
  }

  elegirTema(id: string): void {
    this.usuario.tema = id;
    this.persistir();
  }

  quitarPortada(): void {
    this.usuario.portada = '';
    this.persistir();
  }

  async cambiarImagen(evento: Event, tipo: 'foto' | 'portada'): Promise<void> {
    const input = evento.target as HTMLInputElement;
    const archivo = input.files?.[0];
    if (!archivo) {
      return;
    }
    try {
      const maximo = tipo === 'foto' ? 500 : 1000;
      this.usuario[tipo] = await this.reducir(archivo, maximo);
      this.persistir();
    } catch {
      // si el archivo no es una imagen válida, no se cambia nada
    }
    input.value = '';
  }

  guardar(): void {
    this.persistir();
    this.editando = false;
  }

  // Achica la imagen para que quepa en localStorage
  private async reducir(archivo: File, maximo: number): Promise<string> {
    const url = URL.createObjectURL(archivo);
    const img = new Image();
    await new Promise((ok, error) => {
      img.onload = ok;
      img.onerror = error;
      img.src = url;
    });
    const escala = Math.min(1, maximo / Math.max(img.width, img.height));
    const lienzo = document.createElement('canvas');
    lienzo.width = Math.round(img.width * escala);
    lienzo.height = Math.round(img.height * escala);
    lienzo.getContext('2d')!.drawImage(img, 0, 0, lienzo.width, lienzo.height);
    URL.revokeObjectURL(url);
    return lienzo.toDataURL('image/jpeg', 0.85);
  }

  private persistir(): void {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(this.usuario));
    } catch {
      // si no se puede guardar, los cambios duran mientras la página esté abierta
    }
  }

  private cargar(): Perfil {
    try {
      const guardado = localStorage.getItem(CLAVE);
      if (guardado) {
        return { ...PERFIL_INICIAL, ...JSON.parse(guardado) };
      }
    } catch {
      // se usan los datos iniciales
    }
    return { ...PERFIL_INICIAL };
  }
}