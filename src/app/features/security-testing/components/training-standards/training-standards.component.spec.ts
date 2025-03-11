import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainingStandardsComponent } from './training-standards.component';

describe('TrainingStandardsComponent', () => {
  let component: TrainingStandardsComponent;
  let fixture: ComponentFixture<TrainingStandardsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TrainingStandardsComponent]
    });
    fixture = TestBed.createComponent(TrainingStandardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
