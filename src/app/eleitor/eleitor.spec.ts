import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Eleitor } from './eleitor';

describe('Eleitor', () => {
  let component: Eleitor;
  let fixture: ComponentFixture<Eleitor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Eleitor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Eleitor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
