import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuidanceTableComponent } from './guidance-table.component';

describe('GuidanceTableComponent', () => {
  let component: GuidanceTableComponent;
  let fixture: ComponentFixture<GuidanceTableComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GuidanceTableComponent]
    });
    fixture = TestBed.createComponent(GuidanceTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
