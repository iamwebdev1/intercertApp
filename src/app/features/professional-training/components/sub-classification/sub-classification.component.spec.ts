import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubClassificationComponent } from './sub-classification.component';

describe('SubClassificationComponent', () => {
  let component: SubClassificationComponent;
  let fixture: ComponentFixture<SubClassificationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SubClassificationComponent]
    });
    fixture = TestBed.createComponent(SubClassificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
