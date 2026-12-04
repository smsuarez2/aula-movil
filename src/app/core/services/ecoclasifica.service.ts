import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { EcoClasificaDatos } from '../models/ecoclasifica';

@Injectable({ providedIn: 'root' })
export class EcoClasificaService {
  private readonly http = inject(HttpClient);
  private readonly url = 'assets/data/ecoclasifica.json';

  obtenerDatos(): Observable<EcoClasificaDatos> {
    return this.http.get<EcoClasificaDatos>(this.url);
  }
}