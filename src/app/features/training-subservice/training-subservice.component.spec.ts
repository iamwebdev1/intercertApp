import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainingSubserviceComponent } from './training-subservice.component';

describe('TrainingSubserviceComponent', () => {
  let component: TrainingSubserviceComponent;
  let fixture: ComponentFixture<TrainingSubserviceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TrainingSubserviceComponent]
    });
    fixture = TestBed.createComponent(TrainingSubserviceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
