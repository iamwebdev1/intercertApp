import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RelatedBlogsComponent } from './related-blogs.component';

describe('RelatedBlogsComponent', () => {
  let component: RelatedBlogsComponent;
  let fixture: ComponentFixture<RelatedBlogsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RelatedBlogsComponent]
    });
    fixture = TestBed.createComponent(RelatedBlogsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
