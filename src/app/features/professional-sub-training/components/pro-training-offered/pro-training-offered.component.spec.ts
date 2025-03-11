import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProTrainingOfferedComponent } from './pro-training-offered.component';

describe('ProTrainingOfferedComponent', () => {
  let component: ProTrainingOfferedComponent;
  let fixture: ComponentFixture<ProTrainingOfferedComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProTrainingOfferedComponent]
    });
    fixture = TestBed.createComponent(ProTrainingOfferedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
