const STORAGE_KEY = "app_teachers_v1";

function seed() {
  const existing = localStorage.getItem(STORAGE_KEY);
  if (existing) return;
  const sample = [
    {
      id: String(Date.now()),
      name: "Kristin Watson",
      subject: "Chemistry",
      class: "JSS 2",
      email: "michelle.rivera@example.com",
      gender: "Female",
    },
    {
      id: String(Date.now() + 1),
      name: "Marvin McKinney",
      subject: "French",
      class: "JSS 3",
      email: "debbie.baker@example.com",
      gender: "Female",
    },
  ];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sample));
}

export function getTeachers() {
  seed();
  const raw = localStorage.getItem(STORAGE_KEY) || "[]";
  try {
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

export function addTeacher(teacher) {
  const list = getTeachers();
  const newItem = { id: String(Date.now()), ...teacher };
  list.unshift(newItem);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  return newItem;
}

export function deleteTeacher(id) {
  const list = getTeachers().filter((t) => t.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  return true;
}

export function updateTeacher(id, patch) {
  const list = getTeachers().map((t) => (t.id === id ? { ...t, ...patch } : t));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  return list.find((t) => t.id === id);
}

export default { getTeachers, addTeacher, deleteTeacher, updateTeacher };
