import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerComponent, NgxSpinnerService } from 'ngx-spinner';
import { finalize, timeout } from 'rxjs';
import { CommonService } from '../../../core/globals/common.service';
import { TokenStorageService } from '../../../core/storage/token-storage.service';
import { Login_url } from '../../../core/globals/global-api';
import { LoginResponse } from '../../../core/models/response';
import { GlobalMessage } from '../../../core/globals/global-message.';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, NgxSpinnerComponent],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private commonService = inject(CommonService);
  private tokenStorage = inject(TokenStorageService);
  private router = inject(Router);
  private toastr = inject(ToastrService);
  private spinner = inject(NgxSpinnerService);
  private message = inject(GlobalMessage);

  hidePassword = true;
  loading = signal(false);
  selectedRole: 'EMPLOYEE' | 'ADMIN' = 'EMPLOYEE';

  selectRole(role: 'EMPLOYEE' | 'ADMIN') {
    this.selectedRole = role;
  }

  loginForm = inject(FormBuilder).group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  login(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    this.spinner.show();

    this.commonService
      .post<LoginResponse>(Login_url.login, this.loginForm.value)
      .pipe(
        timeout(60000),
        finalize(() => {
          this.loading.set(false);
          this.spinner.hide();
        }),
      )
      .subscribe({
        next: (response) => {
          if (response.role !== this.selectedRole) {
            this.toastr.error('This account cannot sign in with the selected role.');
            return;
          }
          this.tokenStorage.saveToken(response.token);
          this.tokenStorage.saveRole(response.role);
          this.message.Show_message('Login Successful');
          this.router.navigate([
            response.role === 'ADMIN' ? '/admin/employeecreate' : '/employee/dashboard',
          ]);
        },
        error: (error) => {
          const offline = error.status === 0 || error.name === 'TimeoutError';
          this.toastr.error(
            offline
              ? 'Cannot reach the bank server. Try again later.'
              : (error.error?.message ?? 'Invalid Username or Password'),
          );
        },
      });
  }
}
