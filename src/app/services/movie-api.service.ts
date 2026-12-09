import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {Movie} from '../models/Movie'; //lo andiamo a prendere dal be
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MovieApiService {
  readonly API_URL: string = 'http://localhost:8000/api/v1'
  //readonly pk non dev'essere accessibile e 
  // non dev'essere modificata all'esterno di movie api

  private http: HttpClient = inject(HttpClient); 
  //tutte operazioni httpclient sono asincrone=> return observable

  constructor() { }

  // definiamo il metodo che s’interfaccerà con il backend:
  getMovieList(): Observable<Movie[]> {
  return this.http.get<Movie[]>(`${this.API_URL}/movies/`);
  }
  //ora dobbiamo mandare questi el a movie list che li organizza e renderizza, 
  // cioè se qua abbiamo definito funzione, in movielist la chiameremo

  deleteMovie(movieId: number): Observable<Movie> {
    return this.http.delete<Movie>(`${this.API_URL}/movies/${movieId}/`)
  }
  //riceve movieId param numerico
  //da questo url riceve dato observable, che eliminiamo 
  // e ritorniamo - così chi chiama il metodo può chiamare subscribe(?)
}
