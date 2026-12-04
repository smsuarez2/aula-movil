import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { Producto, RespuestaProductos } from '../models/producto';

@Injectable({ providedIn: 'root' })
export class ProductosService {
  private readonly http = inject(HttpClient);
  private readonly url = 'https://dummyjson.com/products';

  obtenerProductos(): Observable<Producto[]> {
    return this.http
      .get<RespuestaProductos>(this.url, { params: { limit: 12 } })
      .pipe(map(respuesta => respuesta.products));
  }

  obtenerProducto(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.url}/${id}`);
  }
}