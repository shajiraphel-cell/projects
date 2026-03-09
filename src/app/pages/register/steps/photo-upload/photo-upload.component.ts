import { Component, Output, EventEmitter } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common'; // Required for *ngIf
@Component({
  selector: 'app-photo-upload',
  standalone: true,
  imports: [
    ReactiveFormsModule, 
    IonicModule,
    CommonModule // 2. Add it here
  ], 
  templateUrl: './photo-upload.component.html',
  styleUrls: ['./photo-upload.component.scss']
})
export class PhotoUploadComponent {

  @Output() photoSelected = new EventEmitter<string>();

  imagePreview: string | null = null;
  errorMessage: string = '';

  // 📸 Open Camera
  async openCamera() {
    try {
      const image = await Camera.getPhoto({
        quality: 70,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });

      this.setImage(image.dataUrl!);
    } catch (error) {
      console.log(error);
    }
  }

  // 🖼 Open Gallery
  async openGallery() {
    try {
      const image = await Camera.getPhoto({
        quality: 70,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Photos
      });

      this.setImage(image.dataUrl!);
    } catch (error) {
      console.log(error);
    }
  }

  // 💾 Handle File Input (Web fallback)
  onFileSelected(event: any) {
    const file = event.target.files[0];

    if (!file.type.startsWith('image/')) {
      this.errorMessage = 'Only image files allowed';
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      this.errorMessage = 'Max file size is 2MB';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      this.setImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  }

  private setImage(imageData: string) {
    this.errorMessage = '';
    this.imagePreview = imageData;
    this.photoSelected.emit(imageData);
  }

  removePhoto() {
    this.imagePreview = null;
    this.photoSelected.emit('');
  }
}
