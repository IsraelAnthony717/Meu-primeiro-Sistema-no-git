import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Israelexe3 } from './israelexe3';

describe('Israelexe3', () => {
  let component: Israelexe3;
  let fixture: ComponentFixture<Israelexe3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Israelexe3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Israelexe3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
