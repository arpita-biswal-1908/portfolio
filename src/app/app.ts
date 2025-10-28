import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {

  message: string | null = null;

  onSubmit(form: NgForm) {
    if (!form || form.invalid) {
      this.message = 'Please fill in all required fields.';
      return;
    }
    const { name, email } = form.value;
    this.message = `Thanks ${name || 'there'} — I'll get back to you at ${email || 'your email'} soon.`;
    form.resetForm();
    setTimeout(() => (this.message = null), 5000);
  }
  // No direct DOM access in this component to keep SSR-safe.
}