import { Component, Input, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms'; // 1. Import
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common'; 
@Component({
  selector: 'app-contact-info',
    standalone: true,
    imports: [ReactiveFormsModule,IonicModule,CommonModule],
  templateUrl: './contact-info.component.html',
  styleUrls: ['./contact-info.component.scss']
})
export class ContactInfoComponent implements OnInit {

  @Input() form!: FormGroup;

  passwordStrength: string = '';
  strengthColor: string = 'danger';

  ngOnInit() {
    this.form.get('password')?.valueChanges.subscribe(value => {
      this.checkPasswordStrength(value);
    });
  }

  checkPasswordStrength(password: string) {
    if (!password) {
      this.passwordStrength = '';
      return;
    }

    if (password.length < 6) {
      this.passwordStrength = 'Weak';
      this.strengthColor = 'danger';
    } else if (password.match(/^(?=.*[A-Z])(?=.*[0-9])/)) {
      this.passwordStrength = 'Strong';
      this.strengthColor = 'success';
    } else {
      this.passwordStrength = 'Medium';
      this.strengthColor = 'warning';
    }
  }

  get f() {
    return this.form.controls;
  }
}
