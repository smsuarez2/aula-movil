import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ClimaRespuesta } from '../models/clima-respuesta';

@Injectable({
  providedIn: 'root'
})
export class ClimaService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    'https://api.open-meteo.com/v1/forecast';

  obtenerClima(
    latitud: number,
    longitud: number
  ): Observable<ClimaRespuesta> {

    const params = new HttpParams()
      .set('latitude', latitud)
      .set('longitude', longitud)
      .set(
        'current',
        'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code'
      )
      .set('timezone', 'auto');

    return this.http.get<ClimaRespuesta>(
      this.apiUrl,
      { params }
    );
  }
}