import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
  templateUrl: './card.page.html',
  styleUrls: ['./card.page.scss'],
})
export class CardPage {}
