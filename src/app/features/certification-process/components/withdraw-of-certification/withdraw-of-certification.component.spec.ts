import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WithdrawOfCertificationComponent } from './withdraw-of-certification.component';

describe('WithdrawOfCertificationComponent', () => {
  let component: WithdrawOfCertificationComponent;
  let fixture: ComponentFixture<WithdrawOfCertificationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WithdrawOfCertificationComponent]
    });
    fixture = TestBed.createComponent(WithdrawOfCertificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
