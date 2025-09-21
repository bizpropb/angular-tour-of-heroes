import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UpperCasePipe } from '@angular/common';
import { Hero } from '../hero';

@Component({
  selector: 'app-heroes',
  imports: [FormsModule, UpperCasePipe],
  templateUrl: './heroes.html',
  styleUrl: './heroes.scss'
})
export class Heroes {
  hero: Hero = {
    id: 1,
    name: 'Windstorm',
    superpower: 'Wind Control'
  };
}
