import { TestBed } from '@angular/core/testing';
import { CatalogoCursos } from './catalogo-cursos';

describe('CatalogoCursos', () => {
  let service: CatalogoCursos;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CatalogoCursos);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
