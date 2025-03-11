import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssessmentMethodsComponent } from './assessment-methods.component';

describe('AssessmentMethodsComponent', () => {
  let component: AssessmentMethodsComponent;
  let fixture: ComponentFixture<AssessmentMethodsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AssessmentMethodsComponent]
    });
    fixture = TestBed.createComponent(AssessmentMethodsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
