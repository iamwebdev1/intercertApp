import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccelerateGrowthComponent } from './accelerate-growth.component';

describe('AccelerateGrowthComponent', () => {
  let component: AccelerateGrowthComponent;
  let fixture: ComponentFixture<AccelerateGrowthComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AccelerateGrowthComponent]
    });
    fixture = TestBed.createComponent(AccelerateGrowthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
