import { AfterViewInit, Component, OnInit, ViewChild, inject } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Student } from './models/student.model';
import { StudentService } from './services/student.service';
import { StudentDialogComponent } from './components/student-dialog/student-dialog.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  template: `
    <mat-sidenav-container style="height:100vh;">
      <mat-sidenav #drawer mode="side" opened style="width:220px;padding:12px;">
        <h3 style="padding:0 12px;">WTN Portal</h3>
        <mat-nav-list>
          <a mat-list-item (click)="openDialog(null)">
            <mat-icon matListItemIcon>person_add</mat-icon>
            <span matListItemTitle>Register Student</span>
          </a>
          <a mat-list-item (click)="loadStudents()">
            <mat-icon matListItemIcon>refresh</mat-icon>
            <span matListItemTitle>Refresh Data</span>
          </a>
        </mat-nav-list>
      </mat-sidenav>

      <mat-sidenav-content>
        <mat-toolbar color="primary">
          <button mat-icon-button (click)="drawer.toggle()"><mat-icon>menu</mat-icon></button>
          <span>Student Management Dashboard</span>
          <span class="toolbar-spacer"></span>
          <span style="font-size:0.85rem;margin-right:16px;">
            {{ studentService.usingDemoFallback ? 'Offline Demo Mode' : 'Live API (:8080)' }}
          </span>
          <button mat-raised-button (click)="openDialog(null)">+ Add Student</button>
        </mat-toolbar>

        <main style="padding:24px;max-width:1100px;margin:0 auto;">
          <section class="kpi-grid">
            <mat-card class="kpi-card">
              <div>Total Students</div>
              <div class="kpi-value">{{ dataSource.data.length }}</div>
            </mat-card>
            <mat-card class="kpi-card">
              <div>Average Marks</div>
              <div class="kpi-value">{{ averageMarks }}%</div>
            </mat-card>
            <mat-card class="kpi-card">
              <div>Pass Rate</div>
              <div class="kpi-value">{{ passRate }}%</div>
            </mat-card>
          </section>

          <mat-card style="padding:16px;">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Filter students by name, department, or email</mat-label>
              <input matInput (keyup)="applyFilter($event)" placeholder="e.g. Computer Science" />
            </mat-form-field>

            <table mat-table [dataSource]="dataSource" matSort class="full-width">
              <ng-container matColumnDef="studentId">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>ID</th>
                <td mat-cell *matCellDef="let s">{{ s.studentId }}</td>
              </ng-container>
              <ng-container matColumnDef="studentName">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Name</th>
                <td mat-cell *matCellDef="let s">{{ s.studentName }}</td>
              </ng-container>
              <ng-container matColumnDef="department">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Department</th>
                <td mat-cell *matCellDef="let s">{{ s.department }}</td>
              </ng-container>
              <ng-container matColumnDef="email">
                <th mat-header-cell *matHeaderCellDef>Email</th>
                <td mat-cell *matCellDef="let s">{{ s.email }}</td>
              </ng-container>
              <ng-container matColumnDef="marks">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Marks</th>
                <td mat-cell *matCellDef="let s"><strong>{{ s.marks }}%</strong></td>
              </ng-container>
              <ng-container matColumnDef="actions">
                <th mat-header-cell *matHeaderCellDef>Actions</th>
                <td mat-cell *matCellDef="let s">
                  <button mat-icon-button color="primary" (click)="openDialog(s)"><mat-icon>edit</mat-icon></button>
                  <button mat-icon-button color="warn" (click)="deleteStudent(s.studentId!)"><mat-icon>delete</mat-icon></button>
                </td>
              </ng-container>

              <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
              <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
            </table>

            <mat-paginator [pageSizeOptions]="[5, 10, 20]" showFirstLastButtons></mat-paginator>
          </mat-card>
        </main>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `
})
export class AppComponent implements OnInit, AfterViewInit {
  readonly studentService = inject(StudentService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  displayedColumns = ['studentId', 'studentName', 'department', 'email', 'marks', 'actions'];
  dataSource = new MatTableDataSource<Student>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this.loadStudents();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadStudents(): void {
    this.studentService.getStudents().subscribe((list) => {
      this.dataSource.data = list;
    });
  }

  applyFilter(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
  }

  openDialog(student: Student | null): void {
    const ref = this.dialog.open(StudentDialogComponent, { data: student });
    ref.afterClosed().subscribe((result: Student | undefined) => {
      if (!result) return;
      if (student?.studentId) {
        this.studentService.updateStudent(student.studentId, result).subscribe(() => {
          this.snackBar.open('Student updated', 'Close', { duration: 2500 });
          this.loadStudents();
        });
      } else {
        this.studentService.addStudent(result).subscribe(() => {
          this.snackBar.open('Student registered', 'Close', { duration: 2500 });
          this.loadStudents();
        });
      }
    });
  }

  deleteStudent(id: number): void {
    this.studentService.deleteStudent(id).subscribe(() => {
      this.snackBar.open('Student deleted', 'Close', { duration: 2500 });
      this.loadStudents();
    });
  }

  get averageMarks(): string {
    const rows = this.dataSource.data;
    if (!rows.length) return '0';
    return (rows.reduce((sum, s) => sum + Number(s.marks), 0) / rows.length).toFixed(1);
  }

  get passRate(): number {
    const rows = this.dataSource.data;
    if (!rows.length) return 0;
    return Math.round((rows.filter((s) => s.marks >= 50).length / rows.length) * 100);
  }
}
