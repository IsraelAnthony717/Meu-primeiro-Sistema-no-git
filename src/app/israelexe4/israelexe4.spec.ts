import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Israelexe4 } from './israelexe4';

describe('Israelexe4', () => {
  let component: Israelexe4;
  let fixture: ComponentFixture<Israelexe4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Israelexe4]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Israelexe4);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
