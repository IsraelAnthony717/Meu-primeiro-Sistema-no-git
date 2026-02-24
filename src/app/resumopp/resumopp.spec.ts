import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Resumopp } from './resumopp';

describe('Resumopp', () => {
  let component: Resumopp;
  let fixture: ComponentFixture<Resumopp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Resumopp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Resumopp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
