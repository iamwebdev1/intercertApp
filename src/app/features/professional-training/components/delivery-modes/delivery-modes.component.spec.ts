import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeliveryModesComponent } from './delivery-modes.component';

describe('DeliveryModesComponent', () => {
  let component: DeliveryModesComponent;
  let fixture: ComponentFixture<DeliveryModesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DeliveryModesComponent]
    });
    fixture = TestBed.createComponent(DeliveryModesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
