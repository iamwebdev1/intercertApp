import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrcOfferingComponent } from './grc-offering.component';

describe('GrcOfferingComponent', () => {
  let component: GrcOfferingComponent;
  let fixture: ComponentFixture<GrcOfferingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GrcOfferingComponent]
    });
    fixture = TestBed.createComponent(GrcOfferingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
