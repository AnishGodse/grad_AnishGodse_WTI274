import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { opguardGuard } from './opguard-guard';

describe('opguardGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => opguardGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
