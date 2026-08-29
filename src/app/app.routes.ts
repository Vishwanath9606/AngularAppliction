import { Routes } from '@angular/router';
import { FormpageComponent } from './formpage/formpage';
import { SubmitComponent } from './submit/submit';

export const routes: Routes = [
    {path:'',component:FormpageComponent},
    {path:'submit',component:SubmitComponent}
    
];
