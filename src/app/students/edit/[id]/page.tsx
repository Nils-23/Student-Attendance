"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { StorageService } from "@/services/storage";
import { Student } from "@/types";
import StudentForm from "@/components/Students/StudentForm";

export default function EditStudentPage() {
    const params = useParams();
    const [student, setStudent] = useState<Student | undefined>(undefined);

    useEffect(() => {
        if (params.id) {
            const students = StorageService.getStudents();
            const found = students.find((s) => s.id === params.id);
            if (found) {
                setStudent(found);
            }
        }
    }, [params.id]);

    if (!student) {
        return <div>Loading...</div>;
    }

    return <StudentForm initialData={student} isEdit />;
}
