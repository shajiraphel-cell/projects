import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-root',
   standalone: true,
  templateUrl: 'app.component.html',
 template: `
  <ion-app>
    <ion-router-outlet></ion-router-outlet>
  </ion-app>
`,
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {
  constructor() {}
}
