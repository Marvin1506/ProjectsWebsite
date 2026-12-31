import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { About } from '../../components/about/about';

@Component({
  imports: [Header, About],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {}
