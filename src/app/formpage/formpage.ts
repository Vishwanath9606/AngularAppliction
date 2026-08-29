import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './formpage.html',
  styleUrl: './formpage.scss'
})
export class FormpageComponent {

  userForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private userService: UserService
  ) {

    this.userForm = this.fb.group({
      name: ['', Validators.required],

      email: ['', [
        Validators.required,
        Validators.email
      ]],

      mobile: ['', [
        Validators.required,
        Validators.pattern('^[0-9]{10}$')
      ]],

      age: ['', [
        Validators.required,
        Validators.min(18),
        Validators.max(100)
      ]],

      city: ['', Validators.required]
    });
  }

  submitForm(): void {

    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const userData = this.userForm.value;

    console.log('Data sending to backend:', userData);

    this.userService.submitUser(userData).subscribe({
      next: (response) => {
        console.log('Response from backend:', response);
        alert('User saved successfully');

        this.userForm.reset();
      },

      error: (error) => {
        console.error('Error:', error);
        alert('Failed to save user');
      }
    });
  }
}