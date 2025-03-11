import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppealHandlingComponent } from './appeal-handling.component';

describe('AppealHandlingComponent', () => {
  let component: AppealHandlingComponent;
  let fixture: ComponentFixture<AppealHandlingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AppealHandlingComponent]
    });
    fixture = TestBed.createComponent(AppealHandlingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
