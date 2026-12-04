import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full',
  },
  {
    path: 'inicio',
    loadComponent: () =>
      import('./pages/inicio/inicio.component')
        .then(m => m.InicioComponent)
  },
  {
    path: 'cursos',
    loadComponent: () =>
      import('./pages/cursos/cursos.component')
        .then(m => m.CursosComponent)
  },
  {
    path: 'cursos/:id',
    loadComponent: () =>
      import('./pages/detalle-curso/detalle-curso.component')
        .then(m => m.DetalleCursoComponent)
  },
  {
    path: 'perfil',
    loadComponent: () =>
      import('./pages/perfil/perfil.component')
        .then(m => m.PerfilComponent)
  },
  {
    path: 'clima',
    loadComponent: () => import('./pages/clima/clima.page').then( m => m.ClimaPage)
  },
    {
    path: 'publicaciones',
    loadComponent: () => import('./publicaciones/publicaciones.page').then( m => m.PublicacionesPage)
  },
  {
    path: 'productos',
    loadComponent: () => import('./pages/productos/productos.page').then( m => m.ProductosPage)
  },
    {
    path: 'productos/:id',
    loadComponent: () =>
      import('./pages/detalle-producto/detalle-producto.page')
        .then(m => m.DetalleProductoPage)
  },
  {
    path: 'ecoclasifica',
    loadComponent: () => import('./pages/ecoclasifica/ecoclasifica.page').then( m => m.EcoclasificaPage)
  },
   {
    path: 'tareas',
    loadComponent: () => import('./pages/tareas/tareas.page').then( m => m.TareasPage)
  },
  {
    path: '**',
    redirectTo: 'inicio',
  },
  
  
  
  
  
 
  
];