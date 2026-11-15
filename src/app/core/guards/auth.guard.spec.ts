import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { authGuard } from './auth.guard';
import { LoginService } from '../services/login/login.service';

describe('authGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => authGuard(...guardParameters));

  let loginService: jasmine.SpyObj<LoginService>;

  beforeEach(() => {
    loginService = jasmine.createSpyObj<LoginService>('LoginService', ['isAuthenticated']);
    TestBed.configureTestingModule({
      providers: [{ provide: LoginService, useValue: loginService }]
    });
  });

  const run = () => executeGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot);

  it('allows navigation when the user has a token', () => {
    loginService.isAuthenticated.and.returnValue(true);
    expect(run()).toBeTrue();
  });

  it('redirects to /login when there is no token', () => {
    loginService.isAuthenticated.and.returnValue(false);
    const result = run() as UrlTree;
    expect(TestBed.inject(Router).serializeUrl(result)).toBe('/login');
  });
});
