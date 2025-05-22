import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainingVerficationComponent } from './training-verfication.component';

describe('TrainingVerficationComponent', () => {
  let component: TrainingVerficationComponent;
  let fixture: ComponentFixture<TrainingVerficationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TrainingVerficationComponent]
    });
    fixture = TestBed.createComponent(TrainingVerficationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
