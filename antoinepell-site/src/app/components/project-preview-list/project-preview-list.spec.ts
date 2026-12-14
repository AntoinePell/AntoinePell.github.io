import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

import { ProjectPreviewList } from './project-preview-list';

describe('ProjectPreviewList', () => {
  let component: ProjectPreviewList;
  let fixture: ComponentFixture<ProjectPreviewList>;
  let queryParams: BehaviorSubject<ReturnType<typeof convertToParamMap>>;

  beforeEach(async () => {
    queryParams = new BehaviorSubject(convertToParamMap({}));
    await TestBed.configureTestingModule({
      imports: [ProjectPreviewList],
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { queryParamMap: queryParams } }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectPreviewList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('opens the SYLVA details from the project link', () => {
    queryParams.next(convertToParamMap({ project: 'sylva' }));
    fixture.detectChanges();

    expect(component.selectedProject?.pdf_name).toBe('assets/docs/SYLVA_details.pdf');
    expect(fixture.nativeElement.querySelector('app-project-detail h2').textContent).toContain('Sylva');
  });

  it('returns to the list when the project parameter is removed or unknown', () => {
    queryParams.next(convertToParamMap({ project: 'sylva' }));
    queryParams.next(convertToParamMap({}));
    expect(component.selectedProject).toBeNull();

    queryParams.next(convertToParamMap({ project: 'unknown' }));
    expect(component.selectedProject).toBeNull();
  });

  it('clears the project parameter when closing the details', () => {
    const navigate = spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);

    component.closeProject();

    expect(navigate).toHaveBeenCalledWith([], {
      relativeTo: TestBed.inject(ActivatedRoute),
      queryParams: { project: null },
      queryParamsHandling: 'merge'
    });
  });
});
