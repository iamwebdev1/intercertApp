import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainingModesComponent } from './training-modes.component';

describe('TrainingModesComponent', () => {
  let component: TrainingModesComponent;
  let fixture: ComponentFixture<TrainingModesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TrainingModesComponent]
    });
    fixture = TestBed.createComponent(TrainingModesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
