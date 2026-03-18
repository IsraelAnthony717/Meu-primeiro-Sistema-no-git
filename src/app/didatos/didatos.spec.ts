import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Didatos } from './didatos';

describe('Didatos', () => {
  let component: Didatos;
  let fixture: ComponentFixture<Didatos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Didatos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Didatos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
