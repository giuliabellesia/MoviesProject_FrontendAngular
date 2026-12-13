import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MovieItemComponent } from './movie-item.component';
import { Movie } from '../../../models/Movie';

describe('MovieItemComponent', () => {
  let component: MovieItemComponent;
  let fixture: ComponentFixture<MovieItemComponent>;
  const movie: Movie = {
    id: 1,
    title: 'Arrival',
    description: 'A science-fiction film',
    streaming_channel: { id: 1, name: 'Stream' }
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieItemComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovieItemComponent);
    fixture.componentRef.setInput('movie', movie);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders the movie title and description', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h3')?.textContent).toContain(movie.title);
    expect(element.querySelector('.card-text')?.textContent).toContain(movie.description);
  });
});
