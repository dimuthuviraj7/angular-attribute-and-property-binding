// Step 1: Import Component from Angular core
import { Component } from '@angular/core';

@Component({
  selector: 'app-login', // Step 2: Define the component selector
  standalone: true, // Step 3: Mark the component as standalone

  //you cannot use both template and templateUrl at the same time, you should choose one of them
  template: `<h1>login component</h1>
    <p>ddd</p>`,
  templateUrl: 'login.component.html', // Step 4: Define the template URL

  //you cannot use both styles and styleUrl at the same time, you should choose one of them
  styles: `
    h2 {
      color: #18e28e;
    }
  `,
  styleUrl: 'login.component.css', // Step 5: Define the style URL
})
export class LoginComponent {}
