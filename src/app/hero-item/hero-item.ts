import { Component, input, output } from '@angular/core';
import { Hero } from '../hero';

@Component({
  selector: 'app-hero-item',
  imports: [],
  templateUrl: './hero-item.html',
  styleUrl: './hero-item.scss'
})
export class HeroItem {
  hero = input.required<Hero>();
  heroClick = output<number>();

  onHeroClick(): void {
    this.heroClick.emit(this.hero().id);
  }
}
