import { Component, Input, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl,FormBuilder,  } from '@angular/forms'; // 1. Import // 1. Import
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-basic-info',
    standalone: true,
    imports: [ReactiveFormsModule,IonicModule,CommonModule],
  templateUrl: './basic-info.component.html',
  styleUrls: ['./basic-info.component.scss']
})
export class BasicInfoComponent implements OnInit {
 
  @Input() form!: FormGroup;
   /*myForm = new FormGroup({
    fullName: new FormControl('')
  });*/
  age: number | null = null;
  today: string = new Date().toISOString().split('T')[0]; 
  ngOnInit() {
    this.form.get('dob')?.valueChanges.subscribe(date => {
      if (date) {
        const birthDate = new Date(date);
        const today = new Date();
        let calculatedAge = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();

        if (monthDiff < 0 || 
           (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
          calculatedAge--;
        }

        this.age = calculatedAge;
      }
    });
  }

  get f() {
    return this.form.controls;
  }
}
