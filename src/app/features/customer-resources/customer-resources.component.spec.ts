import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerResourcesComponent } from './customer-resources.component';

describe('CustomerResourcesComponent', () => {
  let component: CustomerResourcesComponent;
  let fixture: ComponentFixture<CustomerResourcesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CustomerResourcesComponent]
    });
    fixture = TestBed.createComponent(CustomerResourcesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
