import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfessionalSubTrainingComponent } from './professional-sub-training.component';

describe('ProfessionalSubTrainingComponent', () => {
  let component: ProfessionalSubTrainingComponent;
  let fixture: ComponentFixture<ProfessionalSubTrainingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProfessionalSubTrainingComponent]
    });
    fixture = TestBed.createComponent(ProfessionalSubTrainingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
