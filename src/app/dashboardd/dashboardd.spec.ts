import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dashboardd } from './dashboardd';

describe('Dashboardd', () => {
  let component: Dashboardd;
  let fixture: ComponentFixture<Dashboardd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashboardd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dashboardd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
