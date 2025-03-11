import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicTestingComponent } from './dynamic-testing.component';

describe('DynamicTestingComponent', () => {
  let component: DynamicTestingComponent;
  let fixture: ComponentFixture<DynamicTestingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DynamicTestingComponent]
    });
    fixture = TestBed.createComponent(DynamicTestingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
