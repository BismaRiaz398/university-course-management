import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AppContext = createContext(null);

const STORAGE_KEYS = {
  students: 'ucms_students',
  courses: 'ucms_courses',
  enrollments: 'ucms_enrollments',
};

function loadFromStorage(key) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

export function AppProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setStudents(loadFromStorage(STORAGE_KEYS.students));
    setCourses(loadFromStorage(STORAGE_KEYS.courses));
    setEnrollments(loadFromStorage(STORAGE_KEYS.enrollments));
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEYS.students, JSON.stringify(students));
    }
  }, [students, loaded]);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEYS.courses, JSON.stringify(courses));
    }
  }, [courses, loaded]);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEYS.enrollments, JSON.stringify(enrollments));
    }
  }, [enrollments, loaded]);

  const addStudent = useCallback((student) => {
    const newStudent = { ...student, id: generateId() };
    setStudents((prev) => [...prev, newStudent]);
    return { success: true };
  }, []);

  const deleteStudent = useCallback((id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    setEnrollments((prev) => prev.filter((e) => e.studentId !== id));
  }, []);

  const addCourse = useCallback((course) => {
    const newCourse = { ...course, id: generateId() };
    setCourses((prev) => [...prev, newCourse]);
    return { success: true };
  }, []);

  const deleteCourse = useCallback((id) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
    setEnrollments((prev) => prev.filter((e) => e.courseId !== id));
  }, []);

  const enrollStudent = useCallback((studentId, courseId) => {
    let isDuplicate = false;
    setEnrollments((prev) => {
      const exists = prev.some(
        (e) => e.studentId === studentId && e.courseId === courseId
      );
      if (exists) {
        isDuplicate = true;
        return prev;
      }
      return [
        ...prev,
        {
          id: generateId(),
          studentId,
          courseId,
          enrolledAt: new Date().toISOString(),
        },
      ];
    });
    if (isDuplicate) {
      return { success: false, message: 'Student is already enrolled in this course.' };
    }
    return { success: true };
  }, []);

  const removeEnrollment = useCallback((id) => {
    setEnrollments((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const getStudentById = useCallback(
    (id) => students.find((s) => s.id === id),
    [students]
  );

  const getCourseById = useCallback(
    (id) => courses.find((c) => c.id === id),
    [courses]
  );

  const getStudentEnrollments = useCallback(
    (studentId) => enrollments.filter((e) => e.studentId === studentId),
    [enrollments]
  );

  const value = {
    students,
    courses,
    enrollments,
    loaded,
    addStudent,
    deleteStudent,
    addCourse,
    deleteCourse,
    enrollStudent,
    removeEnrollment,
    getStudentById,
    getCourseById,
    getStudentEnrollments,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
