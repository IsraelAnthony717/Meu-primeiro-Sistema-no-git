import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalhaI } from './detalha-i';

describe('DetalhaI', () => {
  let component: DetalhaI;
  let fixture: ComponentFixture<DetalhaI>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalhaI]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetalhaI);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
