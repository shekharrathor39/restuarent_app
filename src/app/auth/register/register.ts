// import { Component, OnInit } from '@angular/core';
// import {
//   FormBuilder,
//   FormGroup,
//   Validators,
//   AbstractControl,
//   ValidationErrors,
// } from '@angular/forms';
// import { Router } from '@angular/router';
// import { MatSnackBar } from '@angular/material/snack-bar';
// import { AuthService } from '../../services/auth';

// @Component({
//   selector: 'app-register',
//   templateUrl: './register.html',
//   standalone: false,
//   styleUrls: ['./register.scss'],
// })
// export class RegisterComponent implements OnInit {
//   form!: FormGroup;
//   loading = false;
//   hidePassword = true;

//   constructor(
//     private fb: FormBuilder,
//     private authService: AuthService,
//     private router: Router,
//     private snackBar: MatSnackBar,
//   ) {
//     this.initializeForm();
//   }

//   ngOnInit(): void {
//     // Additional initialization if needed
//   }

//   private initializeForm(): void {
//     this.form = this.fb.group(
//       {
//         name: ['', [Validators.required, Validators.minLength(2)]],
//         email: ['', [Validators.required, Validators.email]],
//         phone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
//         password: ['', [Validators.required, Validators.minLength(6)]],
//         confirmPassword: ['', Validators.required],
//       },
//       {
//         validators: this.passwordMatch,
//       },
//     );
//   }

//   passwordMatch(control: AbstractControl): ValidationErrors | null {
//     const password = control.get('password')?.value;
//     const confirmPassword = control.get('confirmPassword')?.value;

//     return password === confirmPassword ? null : { mismatch: true };
//   }

//   onSubmit(): void {
//     if (this.form.invalid) {
//       this.form.markAllAsTouched();
//       return;
//     }

//     this.loading = true;

//     const { confirmPassword, ...data } = this.form.value;

//     this.authService.register(data).subscribe({
//       next: ({ user }) => {
//         this.loading = false;

//         this.snackBar.open('Registration successful. Please login.', 'Close', { duration: 3000 });

//         this.router.navigate(['/auth/login']);
//       },

//       error: (err) => {
//         this.loading = false;

//         this.snackBar.open(err.message || 'Registration failed', 'Close', { duration: 3000 });
//       },
//     });
//   }
// }

import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { EmailService } from '../../service/emailjs';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-register',
  templateUrl: './register.html',
  standalone: false,
  styleUrls: ['./register.scss'],
})
export class RegisterComponent {
  form: FormGroup;
  loading = false;
  hidePassword = true;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private emailService: EmailService,
    private router: Router,
    private snackBar: MatSnackBar,
  ) {
    this.form = this.fb.group(
      {
        name: ['', [Validators.required, Validators.minLength(2)]],
        email: ['', [Validators.required, Validators.email]],
        phone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', Validators.required],
      },
      { validators: this.passwordMatch },
    );
  }

  passwordMatch(group: AbstractControl) {
    const pass = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return pass === confirm ? null : { mismatch: true };
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading = true;

    const { confirmPassword, ...data } = this.form.value;

    this.authService.register(data).subscribe({
      next: ({ user }) => {
        // Send welcome email (runs in background, won't block navigation)
        this.emailService.sendWelcomeEmail(user.name, user.email, data.phone);

        this.snackBar.open(
          `Welcome, ${user.name}! 🎉 Check your email for a welcome message.`,
          '',
          { duration: 4000 },
        );
        this.router.navigate(['/customer/dashboard']);
      },
      error: (err) => {
        this.snackBar.open(err.message, 'Close', { duration: 4000, panelClass: 'error-snack' });
        this.loading = false;
      },
    });
  }
}