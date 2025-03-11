import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhoCanAttendComponent } from './who-can-attend.component';

describe('WhoCanAttendComponent', () => {
  let component: WhoCanAttendComponent;
  let fixture: ComponentFixture<WhoCanAttendComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WhoCanAttendComponent]
    });
    fixture = TestBed.createComponent(WhoCanAttendComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
