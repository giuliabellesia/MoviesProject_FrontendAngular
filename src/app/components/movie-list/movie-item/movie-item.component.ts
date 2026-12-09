import { Component, InputSignal, input } from '@angular/core';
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
}

