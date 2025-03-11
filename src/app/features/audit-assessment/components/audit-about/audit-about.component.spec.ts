import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditAboutComponent } from './audit-about.component';

describe('AuditAboutComponent', () => {
  let component: AuditAboutComponent;
  let fixture: ComponentFixture<AuditAboutComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AuditAboutComponent]
    });
    fixture = TestBed.createComponent(AuditAboutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
