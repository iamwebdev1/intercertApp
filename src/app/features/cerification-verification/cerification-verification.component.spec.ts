import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CerificationVerificationComponent } from './cerification-verification.component';

describe('CerificationVerificationComponent', () => {
  let component: CerificationVerificationComponent;
  let fixture: ComponentFixture<CerificationVerificationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CerificationVerificationComponent]
    });
    fixture = TestBed.createComponent(CerificationVerificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
