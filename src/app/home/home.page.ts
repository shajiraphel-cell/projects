import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  standalone: true,
  styleUrls: ['./home.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule]
})

export class HomePage implements OnInit {
  allProfiles: any[] = [];
  filteredProfiles: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any[]>('https://your-api.com').subscribe(data => {
      this.allProfiles = data;
      this.filteredProfiles = data;
    });
  }
  /*
  ngOnInit() {
  this.profileService.getRecommendedMatches().subscribe(data => {
    this.profiles = data;
  });
}*/

  // Real-time search filter
  onSearch(event: any) {
    const query = event.target.value.toLowerCase();
    this.filteredProfiles = this.allProfiles.filter(p => 
      p.name.toLowerCase().includes(query) || p.religion.toLowerCase().includes(query)
    );
  }
}
