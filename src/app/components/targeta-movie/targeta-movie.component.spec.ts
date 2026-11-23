
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TargetaMovieComponent } from './targeta-movie.component';

describe('TargetaMovieComponent', () => {
  let component: TargetaMovieComponent;
  let fixture: ComponentFixture<TargetaMovieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TargetaMovieComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TargetaMovieComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('movie', {
      id: 1,
      titol: 'Harakiri',
      descripcio: 'Una pel·lícula de samurais.',
      categoria: 'Drama',
      dataActualitzacio: '2026-10-18',
      valoracio: 4.8,
      destacat: true,
    });

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
