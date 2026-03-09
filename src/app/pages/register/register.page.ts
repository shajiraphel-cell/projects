import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
//import { ContactInfoComponent } from './steps/contact-info/contact-info.component';
//import { PersonalInfoComponent } from './steps/personal-info/personal-info.component';
//import { BasicInfoComponent } from './steps/basic-info/basic-info.component';
//import { PhotoUploadComponent } from './steps/photo-upload/photo-upload.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterEvent } from '@angular/router';
import { MenuController } from '@ionic/angular';
import { ApiService } from '../../services/api.service'; // Adjust path if needed
import { Injectable, inject } from '@angular/core';

@Component({
  selector: 'app-register',
  standalone: true,
  styleUrls: ['./register.page.scss'],
  templateUrl: './register.page.html',
  imports: [ReactiveFormsModule,IonicModule, CommonModule, FormsModule]
})
export class RegisterPage  {

  passwordStrength: string = ''; 
   strengthColor: string = 'dark'; // Default color
  dob:any=new Date();
 //private fb = inject(FormBuilder);
  private apiService = inject(ApiService);
  
 registerForm: FormGroup;

  constructor(private fb: FormBuilder) {
     const minDate = new Date();
     
     
    this.registerForm = this.fb.group({
      profileFor: ['', Validators.required],
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      dob: ['', Validators.required],
      gender: ['', Validators.required],
      occupation: ['', Validators.required],
      income: ['', Validators.required],
      religion: ['', Validators.required],
      mobile: ['', Validators.required],
      password: ['', Validators.required],
      passwordStrength: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      caste: ['', Validators.required],
      maritalStatus: ['', Validators.required],
      education: ['', Validators.required],
      about: [''],
      terms: [false, Validators.requiredTrue],
      
    });
   
   
  }
 checkPassword(event: any) {
    const pwd = event.target.value;
    if (pwd.length > 8) {
      this.passwordStrength = 'success'; // Now this works!
    } else {
      this.passwordStrength = 'danger';
    }
  }
  onPasswordInput(ev: any) {
    const value = ev.target.value;
    if (value.length > 8) {
      this.strengthColor = 'success';
    } else {
      this.strengthColor = 'danger';
    }
  }
 onSubmit() {
    if (this.registerForm.valid) {
      this.apiService.registerUser(this.registerForm.value).subscribe({
        next: (res) => alert('Registration Successful!'),
        error: (err) => console.error(err)
      });
    }
  }
/*
  onSubmit() {
    if (this.registerForm.valid) {
      console.log('Form Data:', this.registerForm.value);
      alert('Registration Successful!');
    }
  }*/
  get f() {
    return this.registerForm.controls;
  }
   dateChanged(event:any){
    
  }
  backAction()
  {
    //this.router.navigateByUrl("request");

  }
    logoutAction()
  {
    //this.nav.username=null;
  }
}
  