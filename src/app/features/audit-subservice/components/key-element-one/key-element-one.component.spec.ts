import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KeyElementOneComponent } from './key-element-one.component';

describe('KeyElementOneComponent', () => {
  let component: KeyElementOneComponent;
  let fixture: ComponentFixture<KeyElementOneComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [KeyElementOneComponent]
    });
    fixture = TestBed.createComponent(KeyElementOneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
