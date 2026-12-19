"""Optional demo seed script for DementiaCare presentation & testing.

Run manually ONLY when you want demonstration accounts & sample patients:
    python seed_demo.py

This script never runs automatically at server startup so production/real
databases remain clean and free of fake data.
"""

from __future__ import annotations

from datetime import timedelta

from app.config import now_iso_ist, now_ist, today_ist
from app.services.auth_service import hash_password
from app.services.db import DatabaseService
from app.services.memory_service import upsert_memory


def seed():
    db = DatabaseService()
    today = today_ist()
    yesterday = (now_ist().date() - timedelta(days=1)).isoformat()
    next_week = (now_ist().date() + timedelta(days=7)).isoformat()

    print(f"Seeding DEMO records into: {db.backend_label}")

    def ensure_user(email: str, name: str, role: str, password: str, phone: str, extra=None):
        existing = db.find_one("users", filters=[("email", "==", email)])
        if existing:
            return existing
        doc = {
            "name": name,
            "email": email,
            "role": role,
            "phone": phone,
            "password_hash": hash_password(password),
            "is_active": True,
            "approval_status": "approved",
            "is_demo_record": True,
        }
        if extra:
            doc.update(extra)
        return db.create("users", doc, doc_id=db.generate_id("usr"))

    # Family Admin 1 & 2 (for testing multi-patient data isolation!)
    admin1 = ensure_user("admin@dementiacare.demo", "Ananya Rao (Demo Family)", "admin", "DemoAdmin@123", "+91-9876543210")
    admin2 = ensure_user("family2@dementiacare.demo", "Vikram Nair (Demo Family 2)", "admin", "DemoAdmin@123", "+91-9876500002")

    # Caregivers 1 & 2
    cg1 = ensure_user(
        "caregiver@dementiacare.demo",
        "Priya Menon (Demo Caregiver)",
        "caregiver",
        "DemoCare@123",
        "+91-9876543211",
        {"created_by_admin_id": admin1["id"], "specialization": "Elderly Dementia Support"},
    )
    cg2 = ensure_user(
        "caregiver2@dementiacare.demo",
        "Suresh Gowda (Demo Caregiver 2)",
        "caregiver",
        "DemoCare@123",
        "+91-9876500003",
        {"created_by_admin_id": admin2["id"], "specialization": "Home Geriatric Care"},
    )

    # Patient 1 (belongs to Admin 1, Caregiver 1)
    if not db.get("patients", "DC-DEMO1"):
        db.create(
            "patients",
            {
                "full_name": "Meera Rao (Demo)",
                "age": 74,
                "gender": "Female",
                "blood_group": "O+",
                "care_level": "Moderate Support",
                "medical_conditions": "Mild-to-moderate memory loss (demo record)",
                "allergies": "None recorded",
                "care_instructions": "Speak gently and slowly. Enjoys morning garden walks and soft Carnatic music.",
                "emergency_contact_name": "Ananya Rao",
                "emergency_contact_phone": "+91-9876543210",
                "preferred_language": "en",
                "admin_id": admin1["id"],
                "caregiver_id": cg1["id"],
                "access_pin_hash": hash_password("1234"),
                "access_pin_hint": "1234",
                "ai_memory_consent": True,
                "voice_consent": True,
                "is_demo_record": True,
            },
            doc_id="DC-DEMO1",
        )

    # Patient 2 (belongs to Admin 2, Caregiver 2 — completely isolated from Admin 1!)
    if not db.get("patients", "DC-DEMO2"):
        db.create(
            "patients",
            {
                "full_name": "Raghavan Nair (Demo)",
                "age": 79,
                "gender": "Male",
                "blood_group": "B+",
                "care_level": "Gentle Daily Support",
                "medical_conditions": "Age-related memory decline (demo record)",
                "allergies": "Dust sensitivity",
                "care_instructions": "Prefers Malayalam conversation and afternoon tea at 4 PM.",
                "emergency_contact_name": "Vikram Nair",
                "emergency_contact_phone": "+91-9876500002",
                "preferred_language": "ml",
                "admin_id": admin2["id"],
                "caregiver_id": cg2["id"],
                "access_pin_hash": hash_password("4321"),
                "access_pin_hint": "4321",
                "ai_memory_consent": True,
                "voice_consent": True,
                "is_demo_record": True,
            },
            doc_id="DC-DEMO2",
        )

    # Demo medicines for DC-DEMO1
    if not db.query("medicines", filters=[("patient_id", "==", "DC-DEMO1")]):
        now_h = now_ist().hour
        due_start = f"{max(0, now_h - 0):02d}:00"
        due_end = f"{min(23, now_h + 1):02d}:59"
        db.create("medicines", {
            "patient_id": "DC-DEMO1",
            "medicine_name": "Morning Vitamin D3 (Demo)",
            "dosage": "1000 IU",
            "window_start": "08:00",
            "window_end": "09:00",
            "start_date": yesterday,
            "end_date": next_week,
            "instructions": "Give after breakfast with water.",
            "status": "scheduled",
            "is_cancelled": False,
            "dose_records": {
                yesterday: {
                    "status": "completed",
                    "status_label": "Completed (Confirmed administered)",
                    "remarks": "Taken comfortably after breakfast.",
                    "recorded_at": now_iso_ist(),
                    "recorded_by_id": cg1["id"],
                    "recorded_by_name": cg1["name"],
                }
            },
            "created_by_id": admin1["id"],
        }, doc_id=db.generate_id("med"))

        db.create("medicines", {
            "patient_id": "DC-DEMO1",
            "medicine_name": "Daily Wellness Tablet (Demo)",
            "dosage": "1 Tablet",
            "window_start": due_start,
            "window_end": due_end,
            "start_date": yesterday,
            "end_date": next_week,
            "instructions": "Confirm only after patient swallows with water.",
            "status": "scheduled",
            "is_cancelled": False,
            "dose_records": {},
            "created_by_id": admin1["id"],
        }, doc_id=db.generate_id("med"))

    # Demo daily activities for DC-DEMO1
    if not db.query("activities", filters=[("patient_id", "==", "DC-DEMO1")]):
        for title, cat, t_str, status in [
            ("Morning Garden Walk", "Physical Activity", "07:30", "completed"),
            ("Healthy Breakfast", "Nutrition", "08:30", "completed"),
            ("Memory Matching Game", "Cognitive Exercise", "11:00", "pending"),
            ("Calm Breathing & Meditation", "Relaxation", "16:30", "pending"),
            ("Family Photo Reading", "Social Engagement", "18:00", "pending"),
        ]:
            db.create("activities", {
                "patient_id": "DC-DEMO1",
                "title": title,
                "category": cat,
                "scheduled_date": today,
                "scheduled_time": t_str,
                "description": f"Gentle daily {cat.lower()} session.",
                "status": status,
                "caregiver_remarks": "Participated cheerfully." if status == "completed" else "",
                "created_by_id": admin1["id"],
            }, doc_id=db.generate_id("act"))

    # Demo caregiver update
    if not db.query("care_updates", filters=[("patient_id", "==", "DC-DEMO1")]):
        db.create("care_updates", {
            "patient_id": "DC-DEMO1",
            "caregiver_id": cg1["id"],
            "caregiver_name": cg1["name"],
            "update_type": "daily_report",
            "report_date": today,
            "patient_participation": "Good",
            "observations": "Meera had a calm morning, enjoyed her garden walk, and ate breakfast well.",
            "remarks": "Mood is cheerful and relaxed.",
        }, doc_id=db.generate_id("upd"))

    # Demo cognitive game score
    if not db.query("game_records", filters=[("patient_id", "==", "DC-DEMO1")]):
        db.create("game_records", {
            "patient_id": "DC-DEMO1",
            "game_type": "Memory Matching Game",
            "score": 80,
            "max_score": 100,
            "duration_seconds": 95,
            "difficulty": "gentle",
            "notes": "Demo completed game session",
            "played_at": now_iso_ist(),
        }, doc_id=db.generate_id("gam"))

    # Demo appointment
    if not db.query("appointments", filters=[("patient_id", "==", "DC-DEMO1")]):
        db.create("appointments", {
            "patient_id": "DC-DEMO1",
            "doctor_name": "Dr. Kavita Sharma (Demo)",
            "appointment_date": next_week,
            "appointment_time": "10:30",
            "location": "City Memory Wellness Clinic",
            "reason": "Routine follow-up check-in",
            "status": "scheduled",
        }, doc_id=db.generate_id("apt"))

    # Demo AI memories for DC-DEMO1
    if not db.query("ai_memories", filters=[("patient_id", "==", "DC-DEMO1")]):
        upsert_memory(db, patient_id="DC-DEMO1", category="family", key="daughter's name", value="Aisha", source_text="My daughter's name is Aisha.")
        upsert_memory(db, patient_id="DC-DEMO1", category="preference", key="favorite activity", value="listening to soft morning flute music", source_text="I enjoy listening to soft morning flute music.")

    print("\nDEMO ACCOUNTS CREATED:")
    print("  Admin 1     : admin@dementiacare.demo     / DemoAdmin@123  (Patient: DC-DEMO1)")
    print("  Caregiver 1 : caregiver@dementiacare.demo / DemoCare@123   (Assigned: DC-DEMO1)")
    print("  Patient 1   : ID DC-DEMO1                 / PIN: 1234")
    print("  Admin 2     : family2@dementiacare.demo   / DemoAdmin@123  (Isolated Patient: DC-DEMO2)")
    print("  Caregiver 2 : caregiver2@dementiacare.demo / DemoCare@123  (Assigned: DC-DEMO2)")
    print("  Patient 2   : ID DC-DEMO2                 / PIN: 4321\n")


if __name__ == "__main__":
    seed()
