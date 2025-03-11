import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuspensionOfCertificationComponent } from './suspension-of-certification.component';

describe('SuspensionOfCertificationComponent', () => {
  let component: SuspensionOfCertificationComponent;
  let fixture: ComponentFixture<SuspensionOfCertificationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SuspensionOfCertificationComponent]
    });
    fixture = TestBed.createComponent(SuspensionOfCertificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
