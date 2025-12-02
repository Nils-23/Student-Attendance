"use client";

import { useEffect, useState } from "react";
import { StorageService } from "@/services/storage";
import { Student } from "@/types";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import styles from "./page.module.css";
import Link from "next/link";

export default function StudentsPage() {
    const [students, setStudents] = useState<Student[]>([]);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        loadStudents();
    }, []);

    const loadStudents = () => {
        setStudents(StorageService.getStudents());
    };

    const handleDelete = (id: string) => {
        if (confirm("Are you sure you want to delete this student?")) {
            StorageService.deleteStudent(id);
            loadStudents();
        }
    };

    const filteredStudents = students.filter(
        (s) =>
            s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.admissionNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.class.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="container">
            <header className={styles.header}>
                <div>
                    <h1>Students</h1>
                    <p className={styles.subtitle}>Manage student records</p>
                </div>
                <Link href="/students/add" className="btn btn-primary">
                    <Plus size={18} style={{ marginRight: "0.5rem" }} />
                    Add Student
                </Link>
            </header>

            <div className={styles.controls}>
                <div className={styles.searchWrapper}>
                    <Search size={20} className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Search by name, admission no, or class..."
                        className={styles.searchInput}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="card" style={{ padding: 0, overflow: "hidden" }}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Admission No</th>
                            <th>Class</th>
                            <th style={{ textAlign: "right" }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStudents.length > 0 ? (
                            filteredStudents.map((student) => (
                                <tr key={student.id}>
                                    <td>
                                        <div className={styles.studentName}>{student.name}</div>
                                    </td>
                                    <td>{student.admissionNumber}</td>
                                    <td>
                                        <span className={styles.badge}>{student.class}</span>
                                    </td>
                                    <td style={{ textAlign: "right" }}>
                                        <div className={styles.actions}>
                                            <Link
                                                href={`/students/edit/${student.id}`}
                                                className={`${styles.actionBtn} ${styles.editBtn}`}
                                            >
                                                <Pencil size={16} />
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(student.id)}
                                                className={`${styles.actionBtn} ${styles.deleteBtn}`}
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={4} className={styles.emptyState}>
                                    No students found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
