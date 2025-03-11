import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuspendedClientsComponent } from './suspended-clients.component';

describe('SuspendedClientsComponent', () => {
  let component: SuspendedClientsComponent;
  let fixture: ComponentFixture<SuspendedClientsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SuspendedClientsComponent]
    });
    fixture = TestBed.createComponent(SuspendedClientsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
