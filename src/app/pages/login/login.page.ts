import { Component , OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
//import { environment } from '../../environments/environment'; 
import { Injectable, inject } from '@angular/core';
import { CommonService } from '../../services/common.services';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  standalone: true,
  styleUrls: ['./login.page.scss'],
  imports: [ReactiveFormsModule,IonicModule, CommonModule, FormsModule]
})
export class LoginPage implements OnInit{
//private authService = inject(AuthService);
  //user = { email: '', password: '' };
  loading = false;
  isSubmitted = false;
    showPassword = false;
  loginForm: FormGroup;
  //appversion = environment.appVersion;
  async ngOnInit() {
  /*  this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
      rememberMe: [false],
    }); */
  }

 // constructor(private authService: AuthService, private router: Router) {}
constructor(private fb: FormBuilder,
  private authService: AuthService,     // <--- Add this
  private common: CommonService,         // <--- Add this
  private router: Router

) {
  
     const minDate = new Date();    
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
      rememberMe: [false],
    });
   
   
  }
    toggleShow() {
    this.showPassword = !this.showPassword;
  }

 async onSubmit() {
    this.isSubmitted = true;
    if (this.loginForm.invalid) return;

    //await this.clearlocalstorage();
    //await this.common.createLoading('Please wait while<br> validating user...');
    this.loading = true;

    const { username, password, rememberMe } = this.loginForm.value;
    const appversion = "0.0";//this.appversion;



    this.authService.userAuthentication(username, password, rememberMe, appversion).subscribe({
      next: async (response: any) => {
        // 1. Dismiss loading indicator
        await this.common.dismissLoading();
        this.loading = false;

        // 2. Handle successful login (e.g., store token, navigate)
        if (response && response.token) {
          localStorage.setItem('token', response.token); //
          this.router.navigate(['/dashboard']); //
        } else {
          this.common.presentToast('Authentication failed. Please try again.');
        }
      },
      error: async (err) => {
        // 1. Cleanup on failure
        await this.common.dismissLoading();
        this.loading = false;
        this.isSubmitted = false;

        // 2. Handle specific error codes (e.g., 401 Unauthorized)
        const errorMessage = err.status === 401 
          ? 'Invalid username or password.' 
          : 'An error occurred. Please try again later.';
        
        this.common.presentToast(errorMessage); //
        console.error('Login error:', err);
      }
    });
  }

/* 
  login() {
   this.authService.login(this.user).subscribe({
      next: (res: any) => {
        // Store token in local storage or secure storage
        localStorage.setItem('token', res.token);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => console.error('Login failed', err)
    });
   
  } */
  goToRegister() {
    //debugger;
    //console.log("Register clicked");
  this.router.navigate(['/register']);
}
}