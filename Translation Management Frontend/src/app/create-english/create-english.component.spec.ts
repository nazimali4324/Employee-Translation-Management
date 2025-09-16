import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEnglishComponent } from './create-english.component';

describe('CreateEnglishComponent', () => {
  let component: CreateEnglishComponent;
  let fixture: ComponentFixture<CreateEnglishComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateEnglishComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateEnglishComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
