import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaintainCertificationComponent } from './maintain-certification.component';

describe('MaintainCertificationComponent', () => {
  let component: MaintainCertificationComponent;
  let fixture: ComponentFixture<MaintainCertificationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MaintainCertificationComponent]
    });
    fixture = TestBed.createComponent(MaintainCertificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
