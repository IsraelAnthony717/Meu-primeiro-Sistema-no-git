import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalhaIII } from './detalha-iii';

describe('DetalhaIII', () => {
  let component: DetalhaIII;
  let fixture: ComponentFixture<DetalhaIII>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalhaIII]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetalhaIII);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
