"use client";

import { useEffect, useState } from "react";
import { StorageService } from "@/services/storage";
import { Student, AttendanceRecord, AttendanceStatus } from "@/types";
import { Save, Calendar, Filter } from "lucide-react";
import styles from "./page.module.css";

export default function AttendancePage() {
    const [students, setStudents] = useState<Student[]>([]);
    const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
    const [selectedClass, setSelectedClass] = useState("All");
    const [attendance, setAttendance] = useState<Record<string, AttendanceStatus>>({});
    const [classes, setClasses] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, [date]);

    const loadData = () => {
        setLoading(true);
        const allStudents = StorageService.getStudents();
        const existingAttendance = StorageService.getAttendance(date);

        // Extract unique classes
        const uniqueClasses = Array.from(new Set(allStudents.map(s => s.class))).sort();
        setClasses(uniqueClasses);
        setStudents(allStudents);

        // Map existing attendance to state
        const attendanceMap: Record<string, AttendanceStatus> = {};

        // Default to 'present' for all students if no record exists
        allStudents.forEach(s => {
            attendanceMap[s.id] = 'present';
        });

        // Override with existing records
        existingAttendance.forEach(r => {
            attendanceMap[r.studentId] = r.status;
        });

        setAttendance(attendanceMap);
        setLoading(false);
    };

    const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
        setAttendance(prev => ({
            ...prev,
            [studentId]: status
        }));
    };

    const handleSave = () => {
        const records: AttendanceRecord[] = Object.entries(attendance).map(([studentId, status]) => ({
            id: crypto.randomUUID(),
            studentId,
            date,
            status,
            timestamp: Date.now()
        }));

        StorageService.saveAttendance(records);
        alert("Attendance saved successfully!");
    };

    const filteredStudents = selectedClass === "All"
        ? students
        : students.filter(s => s.class === selectedClass);

    if (loading) return <div className="container">Loading...</div>;

    return (
        <div className="container">
            <header className={styles.header}>
                <div>
                    <h1>Mark Attendance</h1>
                    <p className={styles.subtitle}>Record daily attendance</p>
                </div>
                <button onClick={handleSave} className="btn btn-primary">
                    <Save size={18} style={{ marginRight: "0.5rem" }} />
                    Save Attendance
                </button>
            </header>

            <div className={styles.controls}>
                <div className={styles.controlGroup}>
                    <label className={styles.label}>
                        <Calendar size={16} /> Date
                    </label>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className={styles.input}
                    />
                </div>

                <div className={styles.controlGroup}>
                    <label className={styles.label}>
                        <Filter size={16} /> Class
                    </label>
                    <select
                        value={selectedClass}
                        onChange={(e) => setSelectedClass(e.target.value)}
                        className={styles.select}
                    >
                        <option value="All">All Classes</option>
                        {classes.map(c => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="card" style={{ padding: 0, overflow: "hidden" }}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Student</th>
                            <th>Class</th>
                            <th style={{ textAlign: "center" }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStudents.length > 0 ? (
                            filteredStudents.map((student) => (
                                <tr key={student.id}>
                                    <td>
                                        <div className={styles.studentName}>{student.name}</div>
                                        <div className={styles.admissionNo}>{student.admissionNumber}</div>
                                    </td>
                                    <td>
                                        <span className={styles.badge}>{student.class}</span>
                                    </td>
                                    <td>
                                        <div className={styles.statusOptions}>
                                            <label className={`${styles.statusLabel} ${attendance[student.id] === 'present' ? styles.presentActive : ''}`}>
                                                <input
                                                    type="radio"
                                                    name={`status-${student.id}`}
                                                    value="present"
                                                    checked={attendance[student.id] === 'present'}
                                                    onChange={() => handleStatusChange(student.id, 'present')}
                                                    className={styles.radio}
                                                />
                                                Present
                                            </label>
                                            <label className={`${styles.statusLabel} ${attendance[student.id] === 'absent' ? styles.absentActive : ''}`}>
                                                <input
                                                    type="radio"
                                                    name={`status-${student.id}`}
                                                    value="absent"
                                                    checked={attendance[student.id] === 'absent'}
                                                    onChange={() => handleStatusChange(student.id, 'absent')}
                                                    className={styles.radio}
                                                />
                                                Absent
                                            </label>
                                            <label className={`${styles.statusLabel} ${attendance[student.id] === 'late' ? styles.lateActive : ''}`}>
                                                <input
                                                    type="radio"
                                                    name={`status-${student.id}`}
                                                    value="late"
                                                    checked={attendance[student.id] === 'late'}
                                                    onChange={() => handleStatusChange(student.id, 'late')}
                                                    className={styles.radio}
                                                />
                                                Late
                                            </label>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={3} className={styles.emptyState}>
                                    No students found for this class.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
