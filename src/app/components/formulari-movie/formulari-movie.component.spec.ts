import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormulariMovie } from './formulari-movie.component';

describe('FormulariMovie', () => {
  let component: FormulariMovie;
  let fixture: ComponentFixture<FormulariMovie>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormulariMovie],
    }).compileComponents();

    fixture = TestBed.createComponent(FormulariMovie);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
