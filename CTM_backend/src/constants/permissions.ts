export const PERMISSIONS = {
  TASKS: {
    CREATE:   "tasks.create",
    READ_ALL: "tasks.read_all",
    READ_OWN: "tasks.read_own",
    UPDATE:   "tasks.update",
    ASSIGN:   "tasks.assign",
  },
  CLIENTS: {
    CREATE: "clients.create",
    READ:   "clients.read",
    UPDATE: "clients.update",
    DELETE: "clients.delete",
  },
  USERS: {
    CREATE: "users.create",
    READ:   "users.read",
    UPDATE: "users.update",
    DELETE: "users.delete",
  },
  SCOPES: {
    CREATE: "scopes.create",  
    READ:   "scopes.read",    
    UPDATE: "scopes.update",  
  },
} as const;

type PermissionModule = typeof PERMISSIONS;

export type Permission = {
  [Module in keyof PermissionModule]: PermissionModule[Module][keyof PermissionModule[Module]]
}[keyof PermissionModule];