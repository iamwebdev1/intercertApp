import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrcBenefitsComponent } from './grc-benefits.component';

describe('GrcBenefitsComponent', () => {
  let component: GrcBenefitsComponent;
  let fixture: ComponentFixture<GrcBenefitsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GrcBenefitsComponent]
    });
    fixture = TestBed.createComponent(GrcBenefitsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
