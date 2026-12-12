import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { Movie } from '../../models/Movie';
import { StreamingChannel } from '../../models/StreamingChannel';
import { MovieApiService } from '../../services/movie-api.service';
import { Subscription } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { MovieItemComponent } from './movie-item/movie-item.component';
import { MovieModal } from './movie-modals/movie-modals.component';
//come importo icona? poi devo metterla nel template

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [MovieItemComponent, MovieModal],
  templateUrl: './movie-list.component.html',
  styleUrl: './movie-list.component.css'
})
export class MovieListComponent implements OnInit, OnDestroy{

  // definiamo un metodo che salva in un attributo di classe il risultato di getMovieList()
  movieList = signal<Movie[]>([]); //movieList!: Movie[]; //!: il dato all’inizio può non essere inizializzato
  channelList = signal<StreamingChannel[]>([]); 
  private subscription: Subscription = new Subscription();

  //servizio passato al costruttore e diventa disponibile come attributo di classe
  constructor(private api:MovieApiService){}

  //Gestiamo le subscription al metodo del servizio e invochiamo la funzione di retrieve dei dati nel metodo ngOnInit().
  //getmovieList è sottoscritto a un observable 
  ngOnInit(): void {
    this.onGetMovieList();
    this.onGetChannelList();
  }
    onGetMovieList(): void {
    this.subscription.add(
      this.api.getMovieList().subscribe({
        next: (movieList: Movie[]): void => {
          this.movieList.set(movieList);
        },
        error: (e: HttpErrorResponse) => {
          throw Error(
            `Cannot connect to API: Error: ${e.status} - ${e.message}`
          );
        }
      })
    );
  }

  //colleghiamo metodo service a questo componente
  onDeleteMovie(movieId: number): void {
    this.subscription.add(
      this.api.deleteMovie(movieId).subscribe({
        error: (e: HttpErrorResponse) => {
          throw Error(
              `Cannot connect to API: Error: ${e.status} - ${e.message}`
            );
        },

        complete: () => {
          this.onGetMovieList();
        }
      })
    );
  }

  onGetChannelList(): void {
    this.subscription.add(
      this.api.getChannelList().subscribe({
        next: (channelList: StreamingChannel[]): void => {
          this.channelList.set(channelList);
        },
        error: (e: HttpErrorResponse) => {
          throw Error(
            `Cannot connect to API: Error: ${e.status} - ${e.message}`
          );
        }
      })
    );
  }

  onAddMovie(movie: Movie) {
    this.subscription.add(
      this.api.addMovie(movie).subscribe({
        error: (e: HttpErrorResponse) => {
            console.log(e)
        },

        complete: (): void => {
          this.onGetMovieList();
        }
        //uso complete anziché next pk lista dev'essere chiamata quando
        //richiesta addMovie completa
      })
    )
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}

