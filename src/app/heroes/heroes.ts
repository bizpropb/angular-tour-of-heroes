import { Component, OnInit, inject } from '@angular/core';
import { Hero } from '../hero';
import { HeroService } from '../hero.service';
import { MessageService } from '../message.service';
import { HeroDetail } from '../hero-detail/hero-detail';

@Component({
  selector: 'app-heroes',
  imports: [HeroDetail],
  templateUrl: './heroes.html',
  styleUrl: './heroes.scss'
})
export class Heroes implements OnInit {
  heroes: Hero[] = [];
  selectedHero?: Hero;

  private heroService = inject(HeroService);
  private messageService = inject(MessageService);

  ngOnInit(): void {
    this.getHeroes();
  }

  onSelect(hero: Hero): void {
    this.selectedHero = hero;
    this.messageService.add(`HeroesComponent: Selected hero id=${hero.id}`);
  }

  getHeroes(): void {
    this.heroService.getHeroes()
        .subscribe(heroes => this.heroes = heroes);
  }
}
