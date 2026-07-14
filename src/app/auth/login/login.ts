import { Component, OnInit, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  standalone: false,
  styleUrls: ['./login.scss'],
})
export class LoginComponent implements OnInit {
  form: FormGroup;
  loading = false;
  hidePassword = true;
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar,
    @Inject(PLATFORM_ID) private platformId: Object, // ← add this
  ) {
    // ✅ FormGroup must be created in constructor — this is fine
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    // ✅ Only redirect in the browser, never during SSR
    if (isPlatformBrowser(this.platformId) && this.authService.isLoggedIn) {
      this.router.navigate([this.authService.isAdmin ? '/admin/dashboard' : '/customer/dashboard']);
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    this.authService.login(this.form.value).subscribe({
      next: ({ user }) => {
        this.loading = false;
        this.snackBar.open(`Welcome back, ${user.name}!`, 'Close', { duration: 3000 });
        this.router.navigate([user.role === 'admin' ? '/admin/dashboard' : '/customer/dashboard']);
      },
      error: (err) => {
        this.loading = false;
        this.snackBar.open(err.message || 'Login failed', 'Close', { duration: 3000 });
      },
    });
  }

  fillDemo(role: 'admin' | 'customer'): void {
    if (role === 'admin') {
      this.form.patchValue({ email: 'admin@restaurant.com', password: 'admin123' });
    } else {
      this.form.patchValue({ email: 'john@example.com', password: 'john123' });
    }
  }
}
