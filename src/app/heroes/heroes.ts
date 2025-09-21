import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Hero } from '../hero';
import { HeroService } from '../hero.service';
import { HeroItem } from '../hero-item/hero-item';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-heroes',
  imports: [HeroItem, AsyncPipe],
  templateUrl: './heroes.html',
  styleUrl: './heroes.scss'
})
export class Heroes {
  private heroService = inject(HeroService);
  private router = inject(Router);

  heroes$: Observable<Hero[]> = this.heroService.getHeroes();

  onHeroClick(heroId: number): void {
    this.router.navigate(['/detail', heroId]);
  }
}
