import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SafePipe } from '../../safe-pipe';

@Component({
  selector: 'app-welcome-page',
  imports: [SafePipe, RouterLink],
  templateUrl: './welcome-page.html',
  styleUrl: './welcome-page.css'
})
export class WelcomePage {
  
}
