import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Como } from './como';

describe('Como', () => {
  let component: Como;
  let fixture: ComponentFixture<Como>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Como]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Como);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
