
export const ROUTES = {
    
    API: {
        VERSION:'/v1',
        BASE: '/api',

        AUTH:{
            BASE: '/auth',
            LOGIN: '/login',
            REGISTER: '/register',
            LOGOUT: '/logout',
            REFRESH: '/refresh-token',
            PROFILE: '/profile',
        },

        USERS: {
            BASE: '/users',
            DETAIL: '/:id',
        },
        CLIENTS: {
        BASE: '/clients',
        DETAIL: '/clients/:id',
        },
        SCOPES: {
            BASE: "/scopes",
            DETAIL: "/:id",
        },
        SCOPE_ITEMS: {
            BASE: "/scope-items",
            DETAIL: "/:itemId",
        },
        TASKS: {
            BASE: "/tasks",
            DETAIL: "/:id",
            ASSIGN: "/:id/assign",
            BULK_ASSIGN: "/bulkassign",
            UPDATE_STATUS: "/:id/status",
            GENERATE_TASKS: "/generatetasks/:id",
            FOLLOWUPS: "/followups/active",
        },
        ACTIVITYLOGS:{
            BASE:"/activity-logs",
          DETAIL: "/activity-logs/task/:taskId",        
        },
         TASKLOG: {
            BASE: "/tasklog",
            DETAIL: "/tasklog/:id",
            },
    },

} as const;