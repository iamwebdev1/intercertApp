import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportingAndRemediationComponent } from './reporting-and-remediation.component';

describe('ReportingAndRemediationComponent', () => {
  let component: ReportingAndRemediationComponent;
  let fixture: ComponentFixture<ReportingAndRemediationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReportingAndRemediationComponent]
    });
    fixture = TestBed.createComponent(ReportingAndRemediationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
