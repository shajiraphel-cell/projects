import { Injectable } from '@angular/core';
import { LoadingController, ToastController } from '@ionic/angular';
@Injectable({
  providedIn: 'root' // This makes the service available everywhere
})
export class CommonService {

  private loader: any; 

  constructor(private loadingCtrl: LoadingController,
    private toastCtrl: ToastController 
  ) { }

  // Example: Add a shared variable or method
  public appName: string = "My Application";

  async presentLoading() {
    // 2. Now you can assign to it
    this.loader = await this.loadingCtrl.create({
      message: 'Please wait...',
    });
    await this.loader.present();
  }
  async presentToast(message: string, color: string = 'dark', duration: number = 2000) {
    const toast = await this.toastCtrl.create({
      message: message,
      duration: duration,
      color: color, // e.g., 'success', 'danger', or 'dark'
      position: 'bottom'
    });
    await toast.present();
  }
  showLoader() {
    console.log("Loading...");
  }
    async dismissLoading() {
    if (this.loader) {
      await this.loader.dismiss();
      this.loader = null;
    }
  }
}