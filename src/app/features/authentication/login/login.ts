import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerComponent, NgxSpinnerService } from 'ngx-spinner';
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
  hidePassword = true;
  loading = false;
  loginForm: FormGroup;
  selectedRole: 'EMPLOYEE' | 'ADMIN' = 'EMPLOYEE';

  selectRole(role: 'EMPLOYEE' | 'ADMIN') {
    this.selectedRole = role;
  }

  constructor(
    fb: FormBuilder,
    private commonService: CommonService,
    private tokenStorage: TokenStorageService,
    private router: Router,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    private message: GlobalMessage,
  ) {
    this.loginForm = fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  login(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.spinner.show();

    this.commonService.post<LoginResponse>(Login_url.login, this.loginForm.value).subscribe({
      next: (response) => {
        this.loading = false;
        this.spinner.hide();
        if (response.role !== this.selectedRole) {
          this.toastr.error('This account cannot sign in with the selected role.');
          return;
        }
        this.tokenStorage.saveToken(response.token);
        this.tokenStorage.saveRole(response.role);
        this.message.Show_message('Login Successful');
        const targetRoute =
        this.router.navigate([response.role === 'ADMIN' ? '/admin/employeecreate' : '/employee/dashboard']);
      },
      error: (error) => {
        this.loading = false;
        this.spinner.hide();
        this.toastr.error(error.error?.message ?? 'Invalid Username or Password');
      },
    });
  }
}
