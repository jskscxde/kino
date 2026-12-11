import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Filmdetail } from './filmdetail';

describe('Filmdetail', () => {
  let component: Filmdetail;
  let fixture: ComponentFixture<Filmdetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Filmdetail],
    }).compileComponents();

    fixture = TestBed.createComponent(Filmdetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
