"use client";

import { useEffect, useState } from "react";
import { StorageService } from "@/services/storage";
import { Users, UserCheck, UserX, Clock } from "lucide-react";
import styles from "./page.module.css";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    todayPresent: 0,
    todayAbsent: 0,
    todayLate: 0,
  });

  useEffect(() => {
    StorageService.initialize();
    setStats(StorageService.getDashboardStats());
  }, []);

  const cards = [
    {
      title: "Total Students",
      value: stats.totalStudents,
      icon: Users,
      color: "var(--primary)",
      bg: "#eff6ff",
    },
    {
      title: "Present Today",
      value: stats.todayPresent,
      icon: UserCheck,
      color: "var(--success)",
      bg: "#f0fdf4",
    },
    {
      title: "Absent Today",
      value: stats.todayAbsent,
      icon: UserX,
      color: "var(--danger)",
      bg: "#fef2f2",
    },
    {
      title: "Late Today",
      value: stats.todayLate,
      icon: Clock,
      color: "var(--warning)",
      bg: "#fffbeb",
    },
  ];

  return (
    <div className="container">
      <header className={styles.header}>
        <h1>Dashboard</h1>
        <p className={styles.subtitle}>Overview of today's attendance</p>
      </header>

      <div className={styles.grid}>
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div key={index} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div
                className={styles.iconWrapper}
                style={{ color: card.color, backgroundColor: card.bg }}
              >
                <Icon size={24} />
              </div>
              <div>
                <p className={styles.cardTitle}>{card.title}</p>
                <h3 className={styles.cardValue}>{card.value}</h3>
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.section}>
        <h2>Quick Actions</h2>
        <div className={styles.actions}>
          <a href="/attendance" className="btn btn-primary">Mark Attendance</a>
          <a href="/students" className="btn" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>Manage Students</a>
        </div>
      </div>
    </div>
  );
}
