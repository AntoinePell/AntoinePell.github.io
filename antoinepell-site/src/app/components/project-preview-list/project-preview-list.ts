import { ChangeDetectorRef, Component } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { ProjectPreview } from '../project-preview/project-preview';
import { ProjectDetail } from '../project-detail/project-detail';
import { CommonModule } from '@angular/common';
import { Project } from '../../models/project.model';
import projectData from '../../models/projects.json';


@Component({
  selector: 'app-project-preview-list',
  standalone: true,
  imports: [CommonModule, ProjectPreview, ProjectDetail],
  templateUrl: './project-preview-list.html',
  styleUrl: './project-preview-list.css'
})
export class ProjectPreviewList {
  projects: Project[] = projectData as Project[]; 

  selectedProject: Project | null = null;

  constructor(private route: ActivatedRoute, private router: Router, cdr: ChangeDetectorRef) {
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe(params => {
      const projectId = params.get('project');
      this.selectedProject = this.projects.find(project => this.projectId(project) === projectId) ?? null;
      cdr.markForCheck();
    });
  }

  resetAndSelect(project: Project) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { project: this.projectId(project) },
      queryParamsHandling: 'merge'
    });
  }

  closeProject() {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { project: null },
      queryParamsHandling: 'merge'
    });
  }

  private projectId(project: Project): string {
    return project.pdf_name.split('/').pop()!.replace(/_details\.pdf$/i, '').toLowerCase();
  }
}
