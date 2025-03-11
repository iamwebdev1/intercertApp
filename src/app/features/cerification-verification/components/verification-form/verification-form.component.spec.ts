import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerificationFormComponent } from './verification-form.component';

describe('VerificationFormComponent', () => {
  let component: VerificationFormComponent;
  let fixture: ComponentFixture<VerificationFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VerificationFormComponent]
    });
    fixture = TestBed.createComponent(VerificationFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
