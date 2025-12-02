"use client";

import { useEffect, useState } from "react";
import { StorageService } from "@/services/storage";
import { Student, AttendanceRecord } from "@/types";
import { BarChart3, PieChart, Calendar } from "lucide-react";
import styles from "./page.module.css";

interface StudentReport {
    id: string;
    name: string;
    class: string;
    present: number;
    absent: number;
    late: number;
    percentage: number;
}

export default function ReportsPage() {
    const [reports, setReports] = useState<StudentReport[]>([]);
    const [overallPercentage, setOverallPercentage] = useState(0);

    useEffect(() => {
        loadReports();
    }, []);

    const loadReports = () => {
        const students = StorageService.getStudents();
        const studentReports = students.map(student => {
            const stats = StorageService.getStudentStats(student.id);
            const totalDays = stats.present + stats.absent + stats.late;
            const percentage = totalDays > 0
                ? Math.round(((stats.present + stats.late) / totalDays) * 100)
                : 0;

            return {
                id: student.id,
                name: student.name,
                class: student.class,
                ...stats,
                percentage
            };
        });

        setReports(studentReports);

        // Calculate overall
        const totalPresent = studentReports.reduce((acc, curr) => acc + curr.present + curr.late, 0);
        const totalDays = studentReports.reduce((acc, curr) => acc + curr.present + curr.absent + curr.late, 0);
        setOverallPercentage(totalDays > 0 ? Math.round((totalPresent / totalDays) * 100) : 0);
    };

    return (
        <div className="container">
            <header className={styles.header}>
                <div>
                    <h1>Reports</h1>
                    <p className={styles.subtitle}>Attendance analytics and summaries</p>
                </div>
            </header>

            <div className={styles.overview}>
                <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div className={styles.chartIcon}>
                        <PieChart size={32} />
                    </div>
                    <div>
                        <p className={styles.cardTitle}>Overall Attendance</p>
                        <h3 className={styles.cardValue}>{overallPercentage}%</h3>
                        <p className={styles.cardSub}>Average across all students</p>
                    </div>
                </div>
            </div>

            <div className={styles.section}>
                <h2>Student Performance</h2>
                <div className="card" style={{ padding: 0, overflow: "hidden" }}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Student</th>
                                <th>Class</th>
                                <th style={{ textAlign: "center" }}>Present</th>
                                <th style={{ textAlign: "center" }}>Absent</th>
                                <th style={{ textAlign: "center" }}>Late</th>
                                <th style={{ textAlign: "right" }}>Attendance %</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reports.length > 0 ? (
                                reports.map((report) => (
                                    <tr key={report.id}>
                                        <td>
                                            <div className={styles.studentName}>{report.name}</div>
                                        </td>
                                        <td>
                                            <span className={styles.badge}>{report.class}</span>
                                        </td>
                                        <td style={{ textAlign: "center", color: "var(--success)" }}>{report.present}</td>
                                        <td style={{ textAlign: "center", color: "var(--danger)" }}>{report.absent}</td>
                                        <td style={{ textAlign: "center", color: "var(--warning)" }}>{report.late}</td>
                                        <td style={{ textAlign: "right" }}>
                                            <div className={styles.percentageWrapper}>
                                                <div className={styles.progressBar}>
                                                    <div
                                                        className={styles.progressFill}
                                                        style={{
                                                            width: `${report.percentage}%`,
                                                            backgroundColor: report.percentage < 75 ? 'var(--danger)' : 'var(--success)'
                                                        }}
                                                    />
                                                </div>
                                                <span>{report.percentage}%</span>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className={styles.emptyState}>
                                        No data available.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
