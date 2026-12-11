import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonService } from '../../../core/globals/common.service';
import { TokenStorageService } from '../../../core/storage/token-storage.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerComponent, NgxSpinnerService } from 'ngx-spinner';
import { Login_url } from '../../../core/globals/global-api';
import { LoginResponse } from '../../../core/models/response';
import { GlobalMessageService } from '../../../core/globals/global-message.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, NgxSpinnerComponent],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  hidePassword = true;
  loginForm!: FormGroup;
  selectedRole: 'CUSTOMER' | 'EMPLOYEE' | 'ADMIN' = 'CUSTOMER';

  constructor(
    private formbuilder: FormBuilder,
    private commonService: CommonService,
    private tokenStorage: TokenStorageService,
    private router: Router,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    private message: GlobalMessageService,
  ) {
    this.loginForm = this.formbuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
      rememberMe: [false],
    });
  }

  selectRole(role: 'CUSTOMER' | 'EMPLOYEE' | 'ADMIN') {
    this.selectedRole = role;
  }

  login(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    let jsonin = {
      username: this.loginForm.value.username,
      password: this.loginForm.value.password,
    };

    this.spinner.show();

    this.commonService.post<LoginResponse>(Login_url.login, jsonin).subscribe({
      next: (response) => {
        this.spinner.hide();
        this.tokenStorage.saveToken(response.token);
        this.tokenStorage.saveRole(response.role);
        this.message.success('Login Successful');

        switch (response.role) {
          case 'ADMIN':
            this.router.navigate(['/admin']);
            break;

          case 'EMPLOYEE':
            this.router.navigate(['/employee/dashboard']);
            break;

          case 'CUSTOMER':
            this.router.navigate(['/customer']);
            break;

          default:
            this.router.navigate(['/']);
        }
      },

      error: (error) => {
        this.spinner.hide();
        this.toastr.error(error.error?.message ?? 'Invalid Username or Password');
      },
    });
  }
}
