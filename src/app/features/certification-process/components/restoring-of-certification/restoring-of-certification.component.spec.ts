import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RestoringOfCertificationComponent } from './restoring-of-certification.component';

describe('RestoringOfCertificationComponent', () => {
  let component: RestoringOfCertificationComponent;
  let fixture: ComponentFixture<RestoringOfCertificationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RestoringOfCertificationComponent]
    });
    fixture = TestBed.createComponent(RestoringOfCertificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
