import { Student, AttendanceRecord, AttendanceStatus } from '@/types';

const STORAGE_KEYS = {
    STUDENTS: 'sams_students',
    ATTENDANCE: 'sams_attendance',
};

export const StorageService = {
    // Students
    getStudents: (): Student[] => {
        if (typeof window === 'undefined') return [];
        const data = localStorage.getItem(STORAGE_KEYS.STUDENTS);
        return data ? JSON.parse(data) : [];
    },

    saveStudent: (student: Student): void => {
        const students = StorageService.getStudents();
        const existingIndex = students.findIndex(s => s.id === student.id);

        if (existingIndex >= 0) {
            students[existingIndex] = student;
        } else {
            students.push(student);
        }

        localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
    },

    deleteStudent: (id: string): void => {
        const students = StorageService.getStudents();
        const filtered = students.filter(s => s.id !== id);
        localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(filtered));

        // Also cleanup attendance records for this student? 
        // Maybe keep them for history, but usually we might want to cascade delete.
        // For now, let's keep it simple and just delete the student.
    },

    // Attendance
    getAttendance: (date?: string): AttendanceRecord[] => {
        if (typeof window === 'undefined') return [];
        const data = localStorage.getItem(STORAGE_KEYS.ATTENDANCE);
        const allRecords: AttendanceRecord[] = data ? JSON.parse(data) : [];

        if (date) {
            return allRecords.filter(r => r.date === date);
        }
        return allRecords;
    },

    saveAttendance: (records: AttendanceRecord[]): void => {
        const allRecords = StorageService.getAttendance(); // Get all existing

        // Remove existing records for the same student and date to avoid duplicates/conflicts
        // Or we can just merge.
        // Strategy: For each new record, remove any existing record for that student+date, then add new.

        let updatedRecords = [...allRecords];

        records.forEach(newRecord => {
            updatedRecords = updatedRecords.filter(
                r => !(r.studentId === newRecord.studentId && r.date === newRecord.date)
            );
            updatedRecords.push(newRecord);
        });

        localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(updatedRecords));
    },

    // Stats
    getStudentStats: (studentId: string): { present: number; absent: number; late: number } => {
        const allRecords = StorageService.getAttendance();
        const studentRecords = allRecords.filter(r => r.studentId === studentId);

        const stats = { present: 0, absent: 0, late: 0 };
        studentRecords.forEach(r => {
            if (stats[r.status] !== undefined) {
                stats[r.status]++;
            }
        });

        return stats;
    },

    getDashboardStats: () => {
        const students = StorageService.getStudents();
        const allRecords = StorageService.getAttendance();
        const today = new Date().toISOString().split('T')[0];
        const todayRecords = allRecords.filter(r => r.date === today);

        return {
            totalStudents: students.length,
            todayPresent: todayRecords.filter(r => r.status === 'present').length,
            todayAbsent: todayRecords.filter(r => r.status === 'absent').length,
            todayLate: todayRecords.filter(r => r.status === 'late').length,
        };
    },

    initialize: () => {
        if (typeof window === 'undefined') return;
        const students = localStorage.getItem(STORAGE_KEYS.STUDENTS);

        // Seed if empty or if it looks like the old seed data (<= 5 students)
        if (!students || JSON.parse(students).length <= 5) {
            const seedStudents: Student[] = [
                { id: '1', name: 'Alice Johnson', admissionNumber: 'A001', class: '10A' },
                { id: '2', name: 'Bob Smith', admissionNumber: 'A002', class: '10A' },
                { id: '3', name: 'Charlie Brown', admissionNumber: 'A003', class: '10B' },
                { id: '4', name: 'Diana Prince', admissionNumber: 'A004', class: '10B' },
                { id: '5', name: 'Ethan Hunt', admissionNumber: 'A005', class: '10A' },
                { id: '6', name: 'Fiona Gallagher', admissionNumber: 'A006', class: '11A' },
                { id: '7', name: 'George Michael', admissionNumber: 'A007', class: '11B' },
                { id: '8', name: 'Hannah Montana', admissionNumber: 'A008', class: '10A' },
                { id: '9', name: 'Ian Malcolm', admissionNumber: 'A009', class: '12A' },
                { id: '10', name: 'Julia Roberts', admissionNumber: 'A010', class: '12B' },
                { id: '11', name: 'Kevin Hart', admissionNumber: 'A011', class: '11A' },
                { id: '12', name: 'Liam Neeson', admissionNumber: 'A012', class: '10B' },
                { id: '13', name: 'Monica Geller', admissionNumber: 'A013', class: '12A' },
                { id: '14', name: 'Nathan Drake', admissionNumber: 'A014', class: '11B' },
                { id: '15', name: 'Olivia Wilde', admissionNumber: 'A015', class: '10A' },
                { id: '16', name: 'Peter Parker', admissionNumber: 'A016', class: '11A' },
                { id: '17', name: 'Quentin Tarantino', admissionNumber: 'A017', class: '12B' },
                { id: '18', name: 'Rachel Green', admissionNumber: 'A018', class: '10B' },
                { id: '19', name: 'Steve Rogers', admissionNumber: 'A019', class: '11A' },
                { id: '20', name: 'Tony Stark', admissionNumber: 'A020', class: '12A' },
                { id: '21', name: 'Ursula Buffay', admissionNumber: 'A021', class: '10A' },
                { id: '22', name: 'Victor Von Doom', admissionNumber: 'A022', class: '12B' },
                { id: '23', name: 'Wanda Maximoff', admissionNumber: 'A023', class: '11B' },
                { id: '24', name: 'Xander Cage', admissionNumber: 'A024', class: '12A' },
                { id: '25', name: 'Yara Greyjoy', admissionNumber: 'A025', class: '10B' },
            ];
            localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(seedStudents));
        }
    }
};
