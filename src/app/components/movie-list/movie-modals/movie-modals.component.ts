import { Component, InputSignal, input, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { StreamingChannel } from '../../../models/StreamingChannel';
import { Movie } from '../../../models/Movie';

@Component({
  selector: 'app-movie-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './movie-modals.component.html',
  styleUrl: './movie-modals.component.css'
})
export class MovieModal{
  addMovieForm: FormGroup;
  
  channelList: InputSignal<StreamingChannel[]> =
    input.required<StreamingChannel[]>()

    @Output() addMovieEvent: EventEmitter<Movie> = new EventEmitter();
    
    constructor(private formBuilder: FormBuilder) {
    this.addMovieForm = this.formBuilder.group({
      title: [''],
      description: [''],
      streaming_channel: ['']
    });
  }

  onSubmit(): void {
    this.addMovieEvent.emit(this.addMovieForm.value);
  }
}