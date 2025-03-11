import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CertificationProcessComponent } from './certification-process.component';

describe('CertificationProcessComponent', () => {
  let component: CertificationProcessComponent;
  let fixture: ComponentFixture<CertificationProcessComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CertificationProcessComponent]
    });
    fixture = TestBed.createComponent(CertificationProcessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
