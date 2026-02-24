import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lseleitor } from './lseleitor';

describe('Lseleitor', () => {
  let component: Lseleitor;
  let fixture: ComponentFixture<Lseleitor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lseleitor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Lseleitor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
