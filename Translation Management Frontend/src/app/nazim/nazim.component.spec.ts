import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NazimComponent } from './nazim.component';

describe('NazimComponent', () => {
  let component: NazimComponent;
  let fixture: ComponentFixture<NazimComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NazimComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NazimComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
