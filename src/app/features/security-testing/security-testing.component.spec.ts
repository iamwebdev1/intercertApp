import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecurityTestingComponent } from './security-testing.component';

describe('SecurityTestingComponent', () => {
  let component: SecurityTestingComponent;
  let fixture: ComponentFixture<SecurityTestingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SecurityTestingComponent]
    });
    fixture = TestBed.createComponent(SecurityTestingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
