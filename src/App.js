import React, { useState } from "react";

import {
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate
} from "react-router-dom";

import {
  Leaf,
  FileText,
  Search,
  ClipboardList,
  CheckCircle,
  Clock,
  AlertTriangle,
  MapPin,
  LogOut,
  Menu,
  X,
  Trash2,
  Droplets,
  Lightbulb,
  Construction,
  Camera,
  Building2,
  User,
  ArrowRight
} from "lucide-react";

import {
  getComplaints,
  addComplaint,
  updateComplaint
} from "./services/complaintService";

// ======================================
// AUTHENTICATION
// ======================================

const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem("civictrack_user")) || null;
  } catch {
    return null;
  }
};

const departments = [
  "Roads Department",
  "Sanitation Department",
  "Water Supply Department",
  "Electricity Department",
  "Parks and Public Spaces Department",
  "General Civic Services"
];

const statuses = [
  "Pending",
  "Under Review",
  "Assigned",
  "In Progress",
  "Resolved",
  "Rejected"
];

// ======================================
// PROTECTED ROUTE
// ======================================

function ProtectedRoute({ children, role }) {
  const user = getUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== role) {
    return (
      <Navigate
        to={user.role === "admin" ? "/admin" : "/dashboard"}
        replace
      />
    );
  }

  return children;
}

