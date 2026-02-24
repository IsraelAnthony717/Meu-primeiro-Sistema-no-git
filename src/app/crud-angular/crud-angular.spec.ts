import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CRUDAngular } from './crud-angular';

describe('CRUDAngular', () => {
  let component: CRUDAngular;
  let fixture: ComponentFixture<CRUDAngular>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CRUDAngular]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CRUDAngular);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
