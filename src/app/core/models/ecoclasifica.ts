export interface ProblemaAmbiental {
  titulo: string;
  descripcion: string;
  cifra: string;
}

export interface CategoriaResiduo {
  id: string;
  nombre: string;
  icono: string;
  color: string;
  contenedor: string;
  ejemplos: string[];
  accion: string;
  dato: string;
}

export interface EcoClasificaDatos {
  problema: ProblemaAmbiental;
  categorias: CategoriaResiduo[];
}

export interface ResultadoBusqueda {
  ejemplo: string;
  categoria: CategoriaResiduo;
}

export interface PreguntaQuiz {
  residuo: string;
  correcta: CategoriaResiduo;
}