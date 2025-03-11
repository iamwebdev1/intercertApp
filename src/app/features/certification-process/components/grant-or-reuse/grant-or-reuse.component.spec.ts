import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrantOrReuseComponent } from './grant-or-reuse.component';

describe('GrantOrReuseComponent', () => {
  let component: GrantOrReuseComponent;
  let fixture: ComponentFixture<GrantOrReuseComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GrantOrReuseComponent]
    });
    fixture = TestBed.createComponent(GrantOrReuseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
