import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalheII } from './detalhe-ii';

describe('DetalheII', () => {
  let component: DetalheII;
  let fixture: ComponentFixture<DetalheII>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalheII]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetalheII);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
