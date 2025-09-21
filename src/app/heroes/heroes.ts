import { Component } from '@angular/core';
import { Hero } from '../hero';
import { HEROES } from '../mock-heroes';
import { HeroDetail } from '../hero-detail/hero-detail';

@Component({
  selector: 'app-heroes',
  imports: [HeroDetail],
  templateUrl: './heroes.html',
  styleUrl: './heroes.scss'
})
export class Heroes {
  heroes = HEROES;
  selectedHero?: Hero;

  onSelect(hero: Hero): void {
    this.selectedHero = hero;
  }
}
