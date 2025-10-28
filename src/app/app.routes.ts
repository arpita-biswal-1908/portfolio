import { Routes } from '@angular/router';
import { About } from './about/about';
import { Projects } from './projects/projects';
import { Contact } from './contact/contact';
import { Education } from './education/education';

export const routes: Routes = [
  { path: 'about', component: About },
  { path: 'projects', component: Projects },
  { path: 'contact', component: Contact},
  { path: 'education', component: Education},
  { path: '', redirectTo: '/about', pathMatch: 'full' }
];
