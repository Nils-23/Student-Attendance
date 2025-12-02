"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { StorageService } from "@/services/storage";
import { Student } from "@/types";
import { Save, ArrowLeft } from "lucide-react";
import styles from "./StudentForm.module.css";
import Link from "next/link";

interface StudentFormProps {
    initialData?: Student;
    isEdit?: boolean;
}

export default function StudentForm({ initialData, isEdit = false }: StudentFormProps) {
    const router = useRouter();
    const [formData, setFormData] = useState<Student>({
        id: "",
        name: "",
        admissionNumber: "",
        class: "",
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else {
            setFormData((prev) => ({ ...prev, id: crypto.randomUUID() }));
        }
    }, [initialData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        StorageService.saveStudent(formData);
        router.push("/students");
    };

    return (
        <div className="container">
            <header className={styles.header}>
                <Link href="/students" className={styles.backLink}>
                    <ArrowLeft size={20} />
                    Back to Students
                </Link>
                <h1>{isEdit ? "Edit Student" : "Add New Student"}</h1>
            </header>

            <div className="card" style={{ maxWidth: "600px", margin: "0 auto" }}>
                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.formGroup}>
                        <label htmlFor="name">Full Name</label>
                        <input
                            type="text"
                            id="name"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. John Doe"
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="admissionNumber">Admission Number</label>
                        <input
                            type="text"
                            id="admissionNumber"
                            required
                            value={formData.admissionNumber}
                            onChange={(e) => setFormData({ ...formData, admissionNumber: e.target.value })}
                            placeholder="e.g. A001"
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="class">Class</label>
                        <input
                            type="text"
                            id="class"
                            required
                            value={formData.class}
                            onChange={(e) => setFormData({ ...formData, class: e.target.value })}
                            placeholder="e.g. 10A"
                        />
                    </div>

                    <div className={styles.actions}>
                        <Link href="/students" className="btn" style={{ background: 'var(--background)', color: 'var(--text-secondary)' }}>
                            Cancel
                        </Link>
                        <button type="submit" className="btn btn-primary">
                            <Save size={18} style={{ marginRight: "0.5rem" }} />
                            Save Student
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
