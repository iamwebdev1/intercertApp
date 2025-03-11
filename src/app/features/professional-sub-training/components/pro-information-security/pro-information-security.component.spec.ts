import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProInformationSecurityComponent } from './pro-information-security.component';

describe('ProInformationSecurityComponent', () => {
  let component: ProInformationSecurityComponent;
  let fixture: ComponentFixture<ProInformationSecurityComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProInformationSecurityComponent]
    });
    fixture = TestBed.createComponent(ProInformationSecurityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
