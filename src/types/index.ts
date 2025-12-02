export interface Student {
    id: string;
    name: string;
    admissionNumber: string;
    class: string;
}

export type AttendanceStatus = 'present' | 'absent' | 'late';

export interface AttendanceRecord {
    id: string;
    studentId: string;
    date: string; // ISO date string YYYY-MM-DD
    status: AttendanceStatus;
    timestamp: number;
}

export interface AttendanceSummary {
    present: number;
    absent: number;
    late: number;
    total: number;
}
