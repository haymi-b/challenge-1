const users = [
  { id: 1, username: 'alice', password: 'password123', role: 'admin', name: 'Alice Johnson' },
  { id: 2, username: 'bob', password: 'password123', role: 'member', name: 'Bob Smith' },
  { id: 3, username: 'charlie', password: 'password123', role: 'member', name: 'Charlie Brown' },
];

const tasks = [
  { id: 1, title: 'Set up CI', completed: false, assigneeId: 1 },
  { id: 2, title: 'Review API docs', completed: true, assigneeId: 2 },
  { id: 3, title: 'Draft release notes', completed: false, assigneeId: 3 },
];

let seeded = false;

function seedStore() {
  if (seeded) {
    return;
  }

  seeded = true;
}

function getStoreSnapshot() {
  return {
    users: users.length,
    tasks: tasks.length,
  };
}

module.exports = {
  seedStore,
  getStoreSnapshot,
  users,
  tasks,
};
