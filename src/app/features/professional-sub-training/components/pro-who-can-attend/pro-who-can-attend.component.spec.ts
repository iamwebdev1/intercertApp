import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProWhoCanAttendComponent } from './pro-who-can-attend.component';

describe('ProWhoCanAttendComponent', () => {
  let component: ProWhoCanAttendComponent;
  let fixture: ComponentFixture<ProWhoCanAttendComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProWhoCanAttendComponent]
    });
    fixture = TestBed.createComponent(ProWhoCanAttendComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
