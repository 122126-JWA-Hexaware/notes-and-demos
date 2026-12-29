import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Ttaal } from './ttaal';

describe('Ttaal', () => {
  let component: Ttaal;
  let fixture: ComponentFixture<Ttaal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ttaal],
    }).compileComponents();

    fixture = TestBed.createComponent(Ttaal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
