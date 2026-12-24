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
  selector: 'app-customer-login',
  imports: [ReactiveFormsModule, RouterLink, NgxSpinnerComponent],
  templateUrl: './customer-login.html',
  styleUrl: './customer-login.scss',
})
export class CustomerLogin {
  hidePassword = true;
  loading = false;
  loginForm: FormGroup;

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
        if (response.role !== 'CUSTOMER') {
          this.toastr.error('Bank staff must use the staff sign in.');
          return;
        }
        this.tokenStorage.saveToken(response.token);
        this.tokenStorage.saveRole(response.role);
        this.message.Show_message('Login Successful');
        this.router.navigate(['/customer/dashboard']);
      },
      error: (error) => {
        this.loading = false;
        this.spinner.hide();
        this.toastr.error(error.error?.message ?? 'Invalid Username or Password');
      },
    });
  }
}
