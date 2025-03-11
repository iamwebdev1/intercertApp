import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToolsAndTechniquesComponent } from './tools-and-techniques.component';

describe('ToolsAndTechniquesComponent', () => {
  let component: ToolsAndTechniquesComponent;
  let fixture: ComponentFixture<ToolsAndTechniquesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ToolsAndTechniquesComponent]
    });
    fixture = TestBed.createComponent(ToolsAndTechniquesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
