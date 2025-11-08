export async function GET (){
    const tickets = [
        { 
            id: 't-1001',
            title: 'Cannont connect to VPN',
            description: 'User reports intermittent VPN connectivity errors.',
            priority: 'High'
            status: 'Open'
            assignee: 'Unassigned',
            updatedAt:'2025'
        }
        {
            priority: 'Critical',
            status: 'In Progress',
            assignee: 'Safety Team',
            updatedAt: '2025-11-01T14:40:00Z'
        },
        {
id: 't-1012',
title: 'Jira webhooks not firing',
description: 'Automation rules not triggering builds.',
priority: 'Medium',
status: 'On Hold',
assignee: 'Unassigned',
updatedAt: '2025-10-26T13:00:00Z'
    },
{
            id: 't-1013',
            title: 'Slack login failing on Android 15 beta',
            description: 'App loops between workspace selection and login.',
            priority: 'Low',
            status: 'Open',
            assignee: 'QA',
            updatedAt: '2025-10-25T09:10:00Z'
},
{
        id: 't-1014',
title: 'Finance shared drive permissions',
description: 'Need read-only for external auditor account.',
priority: 'Medium',
status: 'Resolved',
assignee: 'IT Ops',
updatedAt: '2025-11-02T16:30:00Z'
},
{
id: 't-1015',
title: 'MFA enrollment for new interns',
description: 'Batch enroll 12 interns with security keys.',
priority: 'Low',
status: 'On Hold',
assignee: 'Unassigned',
updatedAt: '2025-10-20T10:00:00Z'
},
{
id: 't-1016',
title: 'Confluence page version conflict',
description: 'Edits overwritten when collaborating in real time.',
priority: 'Medium',
status: 'Open',
assignee: 'Docs Team',
updatedAt: '2025-10-22T11:15:00Z'
}
];


return Response.json(tickets);
}