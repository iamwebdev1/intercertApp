import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KeyElementThreeComponent } from './key-element-three.component';

describe('KeyElementThreeComponent', () => {
  let component: KeyElementThreeComponent;
  let fixture: ComponentFixture<KeyElementThreeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [KeyElementThreeComponent]
    });
    fixture = TestBed.createComponent(KeyElementThreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
