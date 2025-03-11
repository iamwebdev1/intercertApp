import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditAssessmentComponent } from './audit-assessment.component';

describe('AuditAssessmentComponent', () => {
  let component: AuditAssessmentComponent;
  let fixture: ComponentFixture<AuditAssessmentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AuditAssessmentComponent]
    });
    fixture = TestBed.createComponent(AuditAssessmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
