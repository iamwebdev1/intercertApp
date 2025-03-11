import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProOfferingsComponent } from './pro-offerings.component';

describe('ProOfferingsComponent', () => {
  let component: ProOfferingsComponent;
  let fixture: ComponentFixture<ProOfferingsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProOfferingsComponent]
    });
    fixture = TestBed.createComponent(ProOfferingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
