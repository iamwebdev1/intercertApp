import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainingImgComponent } from './training-img.component';

describe('TrainingImgComponent', () => {
  let component: TrainingImgComponent;
  let fixture: ComponentFixture<TrainingImgComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TrainingImgComponent]
    });
    fixture = TestBed.createComponent(TrainingImgComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
