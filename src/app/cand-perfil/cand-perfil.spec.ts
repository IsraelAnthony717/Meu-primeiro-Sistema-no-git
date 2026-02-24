import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CandPerfil } from './cand-perfil';

describe('CandPerfil', () => {
  let component: CandPerfil;
  let fixture: ComponentFixture<CandPerfil>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CandPerfil]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CandPerfil);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
