import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QualityManagmentComponent } from './quality-managment.component';

describe('QualityManagmentComponent', () => {
  let component: QualityManagmentComponent;
  let fixture: ComponentFixture<QualityManagmentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [QualityManagmentComponent]
    });
    fixture = TestBed.createComponent(QualityManagmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
