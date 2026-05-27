import { Component } from '@angular/core';
import { StudentsComponent } from './students/students';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentsComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected title = 'my-app';
}