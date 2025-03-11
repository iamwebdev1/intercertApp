import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StaticTestingComponent } from './static-testing.component';

describe('StaticTestingComponent', () => {
  let component: StaticTestingComponent;
  let fixture: ComponentFixture<StaticTestingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StaticTestingComponent]
    });
    fixture = TestBed.createComponent(StaticTestingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
