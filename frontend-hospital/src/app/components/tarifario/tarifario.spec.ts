/* eslint-disable */
// @ts-nocheck
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TarifarioComponent } from './tarifario';

declare var describe: any;
declare var beforeEach: any;
declare var it: any;
declare var expect: any;

describe('TarifarioComponent', () => {
  let component: TarifarioComponent;
  let fixture: ComponentFixture<TarifarioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarifarioComponent, HttpClientTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(TarifarioComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});