
import {
  adaptarMovieApi,
  adaptarMoviesApi,
  prepararMovieApi,
} from './movie.adaptador';

import type {
  MovieApiResponse,
  NouMovie,
} from '../models/movie.model';

describe('adaptarMovieApi', () => {
  const apiMovie: MovieApiResponse = {
    id: 'test-001',
    titol: '  Harakiri  ',
    descripcio: 'Descripció de prova',
    categoria: 'Drama',
    dataActualitzacio: '  2026-10-18  ',
    valoracio: 4.8,
    destacat: true,
  };

  it('hauria de conservar el valor del camp destacat', () => {
    expect(adaptarMovieApi(apiMovie).destacat).toBe(true);
  });

  it('hauria de normalitzar els textos eliminant espais sobrants', () => {
    const adaptada = adaptarMovieApi(apiMovie);

    expect(adaptada.titol).toBe('Harakiri');
    expect(adaptada.descripcio).toBe('Descripció de prova');
    expect(adaptada.dataActualitzacio).toBe('2026-10-18');
  });

  it('hauria de convertir una valoració no vàlida a 0', () => {
    const adaptada = adaptarMovieApi({
      ...apiMovie,
      valoracio: 'abc' as unknown as number,
    });

    expect(adaptada.valoracio).toBe(0);
  });

  it('hauria de rebutjar una categoria no reconeguda', () => {
    expect(() =>
      adaptarMovieApi({
        ...apiMovie,
        categoria: 'Categoria desconeguda',
      }),
    ).toThrow();
  });
});

describe('adaptarMoviesApi', () => {
  it('hauria de adaptar un array complet de pel·lícules', () => {
    const resultat = adaptarMoviesApi([
      {
        id: 'test-001',
        titol: 'Harakiri',
        descripcio: 'Pel·lícula de prova',
        categoria: 'Drama',
        dataActualitzacio: '2026-10-18',
        valoracio: 4.8,
        destacat: true,
      },
      {
        id: 'test-002',
        titol: 'Una altra pel·lícula',
        descripcio: 'Segona pel·lícula de prova',
        categoria: 'Drama',
        dataActualitzacio: '2026-10-19',
        valoracio: 4.2,
        destacat: false,
      },
    ]);

    expect(resultat).toHaveLength(2);
    expect(resultat[0].titol).toBe('Harakiri');
    expect(resultat[1].id).toBe('test-002');
  });

  it('hauria de retornar un array buit si no hi ha pel·lícules', () => {
    expect(adaptarMoviesApi([])).toEqual([]);
  });
});

describe('prepararMovieApi', () => {
  it('hauria de preparar les dades de una pel·lícula nova', () => {
    const novaMovie: NouMovie = {
      titol: '  Harakiri  ',
      descripcio: '  Descripció de prova  ',
      categoria: 'Drama',
      dataActualitzacio: '  2026-10-18  ',
      valoracio: 4.8,
      destacat: true,
    };

    const resultat = prepararMovieApi(novaMovie);

    expect(resultat.titol).toBe('Harakiri');
    expect(resultat.descripcio).toBe('Descripció de prova');
    expect(resultat.dataActualitzacio).toBe('2026-10-18');
    expect(resultat.valoracio).toBe(4.8);
    expect(resultat.destacat).toBe(true);
    expect(resultat).not.toHaveProperty('id');
  });

  it('hauria de posar destacat a false si no esta indicat', () => {
    const novaMovie: NouMovie = {
      titol: 'Harakiri',
      descripcio: 'Descripció de prova',
      categoria: 'Drama',
      dataActualitzacio: '2026-10-18',
      valoracio: 4.8,
    };

    expect(prepararMovieApi(novaMovie).destacat).toBe(false);
  });
});
