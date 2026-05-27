import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Student {
  id: number;
  name: string;
  grades: number[];
  active: boolean;
}

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './students.html',
  styleUrls: ['./students.scss'],
})
export class StudentsComponent {
  students: Student[] = [
    { id: 1, name: 'გიორგი', grades: [90, 85, 92], active: true },
    { id: 2, name: 'ნინო', grades: [70, 65, 60], active: true },
    { id: 3, name: 'დავითი', grades: [55, 48, 50], active: false },
    { id: 4, name: 'მარიამი', grades: [98, 95, 100], active: true },
    { id: 5, name: 'ლუკა', grades: [], active: true },
  ];

  // 3) ერთი სტუდენტის საშუალო ნიშანი
  getAverage(grades: number[]): number {
    if (grades.length === 0) return 0;
    const sum = grades.reduce((acc, g) => acc + g, 0);
    return sum / grades.length;
  }

  // 4) ყველა სტუდენტის საერთო საშუალო (მხოლოდ იმ სტუდენტებისთვის, ვისაც აქვს ნიშნები)
  get overallAverage(): number {
    const withGrades = this.students.filter((s) => s.grades.length > 0);
    if (withGrades.length === 0) return 0;
    const sum = withGrades.reduce((acc, s) => acc + this.getAverage(s.grades), 0);
    return sum / withGrades.length;
  }

  // 5) საშუალო ნიშნის მიხედვით
  getGrade(average: number): string {
    if (average >= 90) return 'A';
    if (average >= 75) return 'B';
    if (average >= 60) return 'C';
    return 'F';
  }
}
