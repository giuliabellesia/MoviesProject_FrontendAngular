import { Component, InputSignal, input, Output, EventEmitter} from '@angular/core';
import { Movie } from '../../../models/Movie';
//prima di fare il template dobbiamo far comunicare item con list: 
// opz1 Input, opz2 InputSignal 

@Component({
  selector: 'app-movie-item',
  standalone: true,
  imports: [],
  templateUrl: './movie-item.component.html',
  styleUrl: './movie-item.component.css'
})

export class MovieItemComponent {
  movie: InputSignal<Movie> = input.required()
  //riceve oggetto tramite property binding e lo renderizza
  //attributo movie obbligatorio con required => non potrà essere omesso
  // movie item deve sentire click elimina e passare evento a padre movie list 
  @Output() deleteMovieEvent: EventEmitter<Movie> = new EventEmitter()
  
  deleteMovie(): void {
    this.deleteMovieEvent.emit(this.movie()); 
    //emette evento passando movie, che è param metodo padre movielist, 
    // ma list.html non lo prende, manda via solo id del movie su cui arriva chiamata event 
  }
}
