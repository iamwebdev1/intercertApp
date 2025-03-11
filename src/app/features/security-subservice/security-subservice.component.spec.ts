import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecuritySubserviceComponent } from './security-subservice.component';

describe('SecuritySubserviceComponent', () => {
  let component: SecuritySubserviceComponent;
  let fixture: ComponentFixture<SecuritySubserviceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SecuritySubserviceComponent]
    });
    fixture = TestBed.createComponent(SecuritySubserviceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
