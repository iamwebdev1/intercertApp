import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditSubserviceComponent } from './audit-subservice.component';

describe('AuditSubserviceComponent', () => {
  let component: AuditSubserviceComponent;
  let fixture: ComponentFixture<AuditSubserviceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AuditSubserviceComponent]
    });
    fixture = TestBed.createComponent(AuditSubserviceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
