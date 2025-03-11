import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CertificationGuidelineComponent } from './certification-guideline.component';

describe('CertificationGuidelineComponent', () => {
  let component: CertificationGuidelineComponent;
  let fixture: ComponentFixture<CertificationGuidelineComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CertificationGuidelineComponent]
    });
    fixture = TestBed.createComponent(CertificationGuidelineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
