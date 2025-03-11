import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompliancesServicesComponent } from './compliances-services.component';

describe('CompliancesServicesComponent', () => {
  let component: CompliancesServicesComponent;
  let fixture: ComponentFixture<CompliancesServicesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CompliancesServicesComponent]
    });
    fixture = TestBed.createComponent(CompliancesServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
