import {Component} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import { LoginService } from '../../../core/services/login/login.service';
import { Router, RouterLink } from '@angular/router';
import { LoginRequest } from '../../../core/models/LoginRequest';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, FormsModule, MatFormFieldModule, MatInputModule, MatDividerModule, MatIconModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm = new FormGroup({
    username: new FormControl("", [Validators.required]),
    password: new FormControl("", [Validators.required])
  });

  constructor(
    private loginService: LoginService,
    private router: Router
  ){}

  onSubmit(): void{
    if(this.loginForm.invalid){
      this.loginForm.markAllAsTouched();
      return;
    }

    const loginData:LoginRequest = {
      UserName: this.loginForm.value.username!,
      Password: this.loginForm.value.password!
    };

    this.loginService.login(loginData).subscribe({
      next: (response) => {
        this.loginService.saveSession(response);
        this.router.navigate(['/home'])
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

}
