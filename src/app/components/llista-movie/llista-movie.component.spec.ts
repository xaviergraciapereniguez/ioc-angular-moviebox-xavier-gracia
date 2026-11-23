import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LlistaMovieComponent } from './llista-movie.component';

describe('LlistaMovieComponent', () => {
  let component: LlistaMovieComponent;
  let fixture: ComponentFixture<LlistaMovieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LlistaMovieComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LlistaMovieComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
