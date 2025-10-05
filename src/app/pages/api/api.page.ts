import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-api',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
  templateUrl: './api.page.html',
  styleUrls: ['./api.page.scss'],
})
export class ApiPage {
  catUrl: string | null = null;

  constructor(private http: HttpClient) {}

  buscarGato() {
    this.http.get<any[]>('https://api.thecatapi.com/v1/images/search')
      .subscribe({
        next: res => this.catUrl = res[0].url,  // pega a URL da imagem
        error: err => {
          console.error(err);
          this.catUrl = null;
        }
      });
  }
}
