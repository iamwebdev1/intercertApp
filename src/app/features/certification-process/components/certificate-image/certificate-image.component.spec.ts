import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CertificateImageComponent } from './certificate-image.component';

describe('CertificateImageComponent', () => {
  let component: CertificateImageComponent;
  let fixture: ComponentFixture<CertificateImageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CertificateImageComponent]
    });
    fixture = TestBed.createComponent(CertificateImageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
