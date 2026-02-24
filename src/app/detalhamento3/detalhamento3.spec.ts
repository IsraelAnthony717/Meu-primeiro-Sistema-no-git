import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Detalhamento3 } from './detalhamento3';

describe('Detalhamento3', () => {
  let component: Detalhamento3;
  let fixture: ComponentFixture<Detalhamento3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Detalhamento3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Detalhamento3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
