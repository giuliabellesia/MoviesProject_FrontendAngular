import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieModalsComponent } from './movie-modals.component';

describe('MovieModalsComponent', () => {
  let component: MovieModalsComponent;
  let fixture: ComponentFixture<MovieModalsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieModalsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovieModalsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
