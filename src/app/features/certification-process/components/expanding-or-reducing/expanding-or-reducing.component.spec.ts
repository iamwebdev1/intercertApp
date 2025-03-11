import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpandingOrReducingComponent } from './expanding-or-reducing.component';

describe('ExpandingOrReducingComponent', () => {
  let component: ExpandingOrReducingComponent;
  let fixture: ComponentFixture<ExpandingOrReducingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ExpandingOrReducingComponent]
    });
    fixture = TestBed.createComponent(ExpandingOrReducingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
