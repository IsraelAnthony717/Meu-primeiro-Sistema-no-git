import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Israelexe2 } from './israelexe2';

describe('Israelexe2', () => {
  let component: Israelexe2;
  let fixture: ComponentFixture<Israelexe2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Israelexe2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Israelexe2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
