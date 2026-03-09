import { Component, Input, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms'; // 1. Import
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common'; 
@Component({
  selector: 'app-personal-info',
    standalone: true,
    imports: [ReactiveFormsModule,IonicModule,CommonModule],
  templateUrl: './personal-info.component.html',
  styleUrls: ['./personal-info.component.scss']
})
export class PersonalInfoComponent {

  @Input() form!: FormGroup;

  get f() {
    return this.form.controls;
  }
}
