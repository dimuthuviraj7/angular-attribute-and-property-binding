import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { Dashboard } from './dashboard/dashboard';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LoginComponent, Dashboard],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title: string = 'Title - helloWorld';
  imageUrl: string =
    'https://res.cloudinary.com/jerrick/image/upload/d_642250b563292b35f27461a7.png,f_jpg,fl_progressive,q_auto,w_1024/65564eabecaa89001dc39525.jpg';
  isDisabled: boolean = false;
  ariaLabelTxt = 'this is a buttion. When clicking in it open somwthing';

  colSpanValue = 2;
}
