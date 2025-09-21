import { Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UpperCasePipe } from '@angular/common';
import { Hero } from '../hero';

@Component({
  selector: 'app-hero-detail',
  imports: [FormsModule, UpperCasePipe],
  templateUrl: './hero-detail.html',
  styleUrl: './hero-detail.scss'
})
export class HeroDetail {
  hero = input<Hero>();
}
