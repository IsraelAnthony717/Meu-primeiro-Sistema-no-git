import { TestBed } from '@angular/core/testing';

import { Criar } from './criar';

describe('Criar', () => {
  let service: Criar;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Criar);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
