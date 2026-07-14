import { AuthCredentials } from '..';
import { TestBed } from '@angular/core/testing';

import { AuthService } from './auth';

describe('AuthCredentials', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
