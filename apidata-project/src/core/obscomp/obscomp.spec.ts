import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Obscomp } from './obscomp';

describe('Obscomp', () => {
  let component: Obscomp;
  let fixture: ComponentFixture<Obscomp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Obscomp],
    }).compileComponents();

    fixture = TestBed.createComponent(Obscomp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
