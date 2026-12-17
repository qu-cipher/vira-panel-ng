import { Component, model, signal, inject } from '@angular/core';
import { Separator } from '../../components/separator/separator';
import { form, required, email, minLength } from '@angular/forms/signals';
import { LoginModel, SignUpModel } from '../../shared/types/auth.model';
import { AuthInput } from '../../components/auth-input/input';

import { Field } from '../../components/field/field';
import { HttpErrorResponse } from '@angular/common/http';

import { Router } from "@angular/router";
import { ToastService } from '../../shared/toast.service';
import { UserService } from '../../shared/user.service';
import { Logger } from '../../shared/logger.service';

@Component({
  imports: [AuthInput, Separator, Field],
  selector: 'vira-auth-auth',
  styleUrl: './auth.css',
  templateUrl: './auth.html',
})
export class Auth {
  private service = inject(UserService);
  private router = inject(Router);
  private toast = inject(ToastService);
  private log = inject(Logger).debug;

  login = signal<LoginModel>({
    username: '',
    password: ''
  });

  singup = signal<SignUpModel>({
    username: '',
    email: '',
    password: ''
  });

  loginForm = form(this.login, (l) => {
    required(l.username, { message: 'نام کاربری نمی‌تواند خالی باشد.' });
    required(l.password, { message: 'رمز عبور نمی‌تواند خالی باشد.' });
  });
  signupForm = form(this.singup, (s) => {
    required(s.username, { message: 'نام کاربری نمی‌تواند خالی باشد.' });
    required(s.email, { message: 'ایمیل نمی‌تواند خالی باشد.' })
    required(s.password, { message: 'رمز عبور نمی‌تواند خالی باشد.' });

    email(s.email, { message: 'یک ایمیل معتبر وارد کنید.' });
    minLength(s.password, 8, { message: 'حداقل ۸ کاراکتر' });
  });

  card = model<'login' | 'signup'>('login');

  loginSubmit(e: Event) {
    this.log("AUTH", "Login submit requested.");

    const creds = this.login();
    
    this.log("AUTH", `Login credentials: ${creds.username} ${creds.password}`);
    
    this.log("AUTH", "Sending login request...");
    
    this.service.login(creds).subscribe({
      next: (res) => {
        this.log("AUTH", `Login request got a response with code ${res.status}`);

        if (res.status == 200) {
            this.log("AUTH", `Saving tokens`);
            
            this.service.saveToken(res.accessToken);
            this.service.saveToStorage('refresh', res.refreshToken);
            this.toast.show("وارد شدید", { kind: "success" });

            this.router.navigate(["/_red"]);
        }
      },

      error: (err: HttpErrorResponse) => {
        this.log("AUTH", `Login request ended up with errors!`);
        this.log("AUTH", `* Error:`, err.error);
        this.log("AUTH", `* Error type: ${err.type}`);
        this.log("AUTH", `* Error name: ${err.name}`);
        this.log("AUTH", `* Error code: ${err.status}`);
        this.log("AUTH", `* Error message: ${err.message}`);
        this.log("AUTH", `* Error headers:`, err.headers);
        this.log("AUTH", `* Error url: ${err.url}`);

        switch (err.status) {
          case 401: {
            this.toast.show("نام کاربری یا رمز عبور اشتباه است", { kind: "error" });
            break;
          }
          default: {
            this.toast.show("خطای ناشناخته", { kind: "error" });
            break;
          }
        }
      }
    });

    e.preventDefault();
  }

  signUpSubmit(e: Event) {
    e.preventDefault();
  }
}
