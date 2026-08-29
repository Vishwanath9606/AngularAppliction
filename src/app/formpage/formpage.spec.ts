import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { of } from 'rxjs';

import { FormpageComponent } from './formpage';
import { UserService } from '../services/user.service';

describe('FormpageComponent', () => {
  let component: FormpageComponent;
  let fixture: ComponentFixture<FormpageComponent>;
  let userService: jasmine.SpyObj<UserService>;

  beforeEach(async () => {
    userService = jasmine.createSpyObj('UserService', ['submitUser']);
    userService.submitUser.and.returnValue(of({ success: true }));

    await TestBed.configureTestingModule({
      imports: [FormpageComponent, ReactiveFormsModule],
      providers: [{ provide: UserService, useValue: userService }]
    }).compileComponents();

    fixture = TestBed.createComponent(FormpageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should submit the form payload through the user service', () => {
    component.userForm.setValue({
      name: 'Alice',
      email: 'alice@example.com',
      mobile: '9876543210',
      age: 25,
      city: 'Bangalore'
    });

    component.submitForm();

    expect(userService.submitUser).toHaveBeenCalledWith({
      name: 'Alice',
      email: 'alice@example.com',
      mobile: '9876543210',
      age: 25,
      city: 'Bangalore'
    });
  });
});
