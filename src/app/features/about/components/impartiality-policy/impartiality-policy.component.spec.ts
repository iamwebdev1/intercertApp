import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImpartialityPolicyComponent } from './impartiality-policy.component';

describe('ImpartialityPolicyComponent', () => {
  let component: ImpartialityPolicyComponent;
  let fixture: ComponentFixture<ImpartialityPolicyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ImpartialityPolicyComponent]
    });
    fixture = TestBed.createComponent(ImpartialityPolicyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
