import {Component} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../../core/services/user/user.service';
import { UserCreate } from '../../../core/models/UserCreate';
@Component({
  selector: 'app-register-user',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, FormsModule, MatFormFieldModule, MatInputModule, MatDividerModule, MatIconModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register-user.component.html',
  styleUrl: './register-user.component.css'
})
export class RegisterUserComponent {
  registerForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.maxLength(200)]),
    email: new FormControl('', [Validators.required, Validators.maxLength(200), Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)])
  })
  errorMessage = '';

  constructor(private userService:UserService, private router: Router){}

  onSubmit(){
    if(this.registerForm.invalid){
      this.registerForm.markAllAsTouched();
      return;
    }

    const newUser: UserCreate = {
      Name: this.registerForm.value.name!,
      Email:this.registerForm.value.email!,
      Password: this.registerForm.value.password!
    };

    this.userService.RegisterUser(newUser).subscribe({
      next:() => {
        this.router.navigate(['/login']);
      },
      error: (err) => {
        if(err.status === 400)
        {
          this.errorMessage = err.error?.message;
        }
        else{
            console.log(err);
        }
      }
    });
  }
}
