import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainingOfferedComponent } from './training-offered.component';

describe('TrainingOfferedComponent', () => {
  let component: TrainingOfferedComponent;
  let fixture: ComponentFixture<TrainingOfferedComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TrainingOfferedComponent]
    });
    fixture = TestBed.createComponent(TrainingOfferedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
