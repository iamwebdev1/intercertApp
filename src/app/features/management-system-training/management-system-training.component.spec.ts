import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManagementSystemTrainingComponent } from './management-system-training.component';

describe('ManagementSystemTrainingComponent', () => {
  let component: ManagementSystemTrainingComponent;
  let fixture: ComponentFixture<ManagementSystemTrainingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ManagementSystemTrainingComponent]
    });
    fixture = TestBed.createComponent(ManagementSystemTrainingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
