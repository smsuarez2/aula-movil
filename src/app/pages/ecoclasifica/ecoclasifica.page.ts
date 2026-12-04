import { Component, OnInit, computed, inject, signal } from '@angular/core';

import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonIcon,
  IonLabel,
  IonProgressBar,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonSpinner
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  beerOutline,
  checkmarkCircleOutline,
  leafOutline,
  newspaperOutline,
  waterOutline,
  wineOutline
} from 'ionicons/icons';

import { HeaderComponent } from '../../core/components/header/header.component';
import {
  CategoriaResiduo,
  EcoClasificaDatos,
  PreguntaQuiz,
  ResultadoBusqueda
} from '../../core/models/ecoclasifica';
import { EcoClasificaService } from '../../core/services/ecoclasifica.service';

type Vista = 'aprender' | 'buscar' | 'progreso' | 'quiz';

const CLAVE_COMPROMISOS = 'ecoclasifica-compromisos';
const PREGUNTAS_POR_RONDA = 5;

@Component({
  selector: 'app-ecoclasifica',
  standalone: true,
  imports: [
    HeaderComponent,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonContent,
    IonIcon,
    IonLabel,
    IonProgressBar,
    IonSearchbar,
    IonSegment,
    IonSegmentButton,
    IonSpinner
  ],
  templateUrl: './ecoclasifica.page.html',
  styleUrl: './ecoclasifica.page.scss'
})
export class EcoclasificaPage implements OnInit {
  private readonly servicio = inject(EcoClasificaService);

  // Estado de la carga
  datos = signal<EcoClasificaDatos | null>(null);
  cargando = signal(true);
  error = signal(false);

  // Estado de la interfaz
  vista = signal<Vista>('aprender');
  seleccionada = signal<CategoriaResiduo | null>(null);
  busqueda = signal('');
  compromisos = signal<string[]>(this.leerCompromisos());

  // Estado del quiz
  preguntas = signal<PreguntaQuiz[]>([]);
  indice = signal(0);
  puntaje = signal(0);
  respuesta = signal<CategoriaResiduo | null>(null);

  // Valores calculados: se recalculan solos cuando cambian las signals que usan
  resultados = computed<ResultadoBusqueda[]>(() => {
    const texto = this.normalizar(this.busqueda());
    const datos = this.datos();
    if (!texto || !datos) {
      return [];
    }
    return datos.categorias.flatMap(categoria =>
      categoria.ejemplos
        .filter(ejemplo => this.normalizar(ejemplo).includes(texto))
        .map(ejemplo => ({ ejemplo, categoria }))
    );
  });

  misCompromisos = computed(() =>
    (this.datos()?.categorias ?? []).filter(c => this.compromisos().includes(c.id))
  );

  progreso = computed(() => {
    const total = this.datos()?.categorias.length ?? 0;
    return total > 0 ? this.compromisos().length / total : 0;
  });

  porcentaje = computed(() => Math.round(this.progreso() * 100));

  preguntaActual = computed(() => this.preguntas()[this.indice()] ?? null);

  quizTerminado = computed(
    () => this.preguntas().length > 0 && this.indice() >= this.preguntas().length
  );

  mensajeFinal = computed(() => {
    const total = this.preguntas().length;
    const aciertos = this.puntaje();
    if (aciertos === total) {
      return '¡Excelente! Ya sabes separar tus residuos.';
    }
    if (aciertos >= total / 2) {
      return '¡Muy bien! Repasa en "Aprender" las categorías que fallaste.';
    }
    return 'Sigue practicando: repasa la pestaña "Aprender" y vuelve a intentarlo.';
  });

  constructor() {
    addIcons({
      beerOutline,
      checkmarkCircleOutline,
      leafOutline,
      newspaperOutline,
      waterOutline,
      wineOutline
    });
  }

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set(false);

    this.servicio.obtenerDatos().subscribe({
      next: (datos) => {
        this.datos.set(datos);
        this.cargando.set(false);
        this.iniciarQuiz();
      },
      error: () => {
        this.error.set(true);
        this.cargando.set(false);
      }
    });
  }

  cambiarVista(evento: Event): void {
    const valor = (evento as CustomEvent).detail?.value;
    if (valor === 'aprender' || valor === 'buscar' || valor === 'progreso' || valor === 'quiz') {
      this.vista.set(valor);
    }
  }

  seleccionar(categoria: CategoriaResiduo): void {
    this.seleccionada.set(categoria);
  }

  // Desde un resultado de búsqueda, salta a la pestaña "Aprender" con esa categoría
  verCategoria(categoria: CategoriaResiduo): void {
    this.seleccionada.set(categoria);
    this.vista.set('aprender');
  }

  buscar(evento: Event): void {
    const valor = (evento as CustomEvent).detail?.value ?? '';
    this.busqueda.set(valor);
  }

  comprometer(categoria: CategoriaResiduo): void {
    if (!this.compromisos().includes(categoria.id)) {
      this.compromisos.update(lista => [...lista, categoria.id]);
      this.guardarCompromisos();
    }
  }

  quitarCompromiso(categoria: CategoriaResiduo): void {
    this.compromisos.update(lista => lista.filter(id => id !== categoria.id));
    this.guardarCompromisos();
  }

  // Arma una ronda nueva: toma los ejemplos del JSON, los mezcla y elige 5
  iniciarQuiz(): void {
    const datos = this.datos();
    if (!datos) {
      return;
    }
    const todas: PreguntaQuiz[] = datos.categorias.flatMap(categoria =>
      categoria.ejemplos.map(residuo => ({ residuo, correcta: categoria }))
    );
    this.preguntas.set(this.mezclar(todas).slice(0, PREGUNTAS_POR_RONDA));
    this.indice.set(0);
    this.puntaje.set(0);
    this.respuesta.set(null);
  }

  responder(categoria: CategoriaResiduo): void {
    const pregunta = this.preguntaActual();
    if (!pregunta || this.respuesta() !== null) {
      return;
    }
    this.respuesta.set(categoria);
    if (categoria.id === pregunta.correcta.id) {
      this.puntaje.update(p => p + 1);
    }
  }

  siguiente(): void {
    this.respuesta.set(null);
    this.indice.update(i => i + 1);
  }

  // Pasa a minúsculas y quita tildes: "Cáscara" y "cascara" coinciden
  private normalizar(texto: string): string {
    return texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  // Mezcla una lista al azar (algoritmo de Fisher-Yates)
  private mezclar<T>(lista: T[]): T[] {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  private guardarCompromisos(): void {
    try {
      localStorage.setItem(CLAVE_COMPROMISOS, JSON.stringify(this.compromisos()));
    } catch {
      // si el navegador no permite guardar, los datos duran mientras la página esté abierta
    }
  }

  private leerCompromisos(): string[] {
    try {
      const guardado = localStorage.getItem(CLAVE_COMPROMISOS);
      if (guardado) {
        const lista = JSON.parse(guardado);
        if (Array.isArray(lista)) {
          return lista;
        }
      }
    } catch {
      // se empieza sin compromisos
    }
    return [];
  }
}