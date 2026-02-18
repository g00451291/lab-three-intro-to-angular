import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// Importing child components
import { AComponent } from './acomponent/acomponent';
import { BComponent } from './bcomponent/bcomponent';

// Defining the main component for the app
@Component({
  selector: 'root-directive',
  // 'imports' array allows other Angular components to be used within this component
  imports: [RouterOutlet, AComponent, BComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Declaring class variables for 'name' and 'age'
  name:string = "Kai"; // Static name value
  age:number = 20; // Static age value
  protected readonly title = signal('my-first-app');
}
