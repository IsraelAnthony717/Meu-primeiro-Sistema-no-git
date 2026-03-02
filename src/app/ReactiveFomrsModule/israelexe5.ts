import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-israelexe5',
  imports: [ReactiveFormsModule],
  templateUrl: './israelexe5.html',
  styleUrl: './israelexe5.css'
})
export class Israelexe5 {
  formulario = new FormGroup({
    email : new FormControl (''),
    pass : new FormControl (''),
    idade : new FormControl (null)
  });
}
