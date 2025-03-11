import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResourceSubnavComponent } from './resource-subnav.component';

describe('ResourceSubnavComponent', () => {
  let component: ResourceSubnavComponent;
  let fixture: ComponentFixture<ResourceSubnavComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ResourceSubnavComponent]
    });
    fixture = TestBed.createComponent(ResourceSubnavComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
