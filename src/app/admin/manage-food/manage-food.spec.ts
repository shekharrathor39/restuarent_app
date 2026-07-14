import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageFood } from './manage-food';

describe('ManageFood', () => {
  let component: ManageFood;
  let fixture: ComponentFixture<ManageFood>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ManageFood],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageFood);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
