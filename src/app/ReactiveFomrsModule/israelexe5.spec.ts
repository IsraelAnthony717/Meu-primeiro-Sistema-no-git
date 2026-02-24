import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Israelexe5 } from './israelexe5';

describe('Israelexe5', () => {
  let component: Israelexe5;
  let fixture: ComponentFixture<Israelexe5>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Israelexe5]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Israelexe5);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
