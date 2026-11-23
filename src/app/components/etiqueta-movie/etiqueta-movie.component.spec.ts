import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EtiquetaMovieComponent } from './etiqueta-movie.component';

describe('EtiquetaMovieComponent', () => {
  let component: EtiquetaMovieComponent;
  let fixture: ComponentFixture<EtiquetaMovieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EtiquetaMovieComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EtiquetaMovieComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
